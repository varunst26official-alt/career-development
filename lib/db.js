'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

const BASE_DATA_DIR = process.env.VERCEL ? os.tmpdir() : process.cwd();
const LOCAL_DB_DIR = path.join(BASE_DATA_DIR, '.local-db');
const LOCAL_DB_FILE = path.join(LOCAL_DB_DIR, 'techmatrix.json');
const SESSION_COOKIE = 'tm_session';
const SESSION_TTL_SEC = 7 * 24 * 60 * 60; // 7 days

let pgPool = null;
let schemaReady = false;

function getDatabaseUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || '';
}

function getSecret() {
  return process.env.JWT_SECRET || 'techmatrix-standalone-secret-change-in-prod';
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlDecode(str) {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
  return Buffer.from(b64, 'base64').toString('utf8');
}

function signSessionToken(user) {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const payload = base64UrlEncode(JSON.stringify({
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: now,
    exp: now + SESSION_TTL_SEC
  }));
  const sig = base64UrlEncode(crypto.createHmac('sha256', getSecret()).update(`${header}.${payload}`).digest());
  return `${header}.${payload}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, sig] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', getSecret()).update(`${header}.${payload}`).digest()
  );
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const claims = JSON.parse(base64UrlDecode(payload));
    if (!claims || !claims.sub || claims.exp < Math.floor(Date.now() / 1000)) return null;
    return claims;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers && req.headers.cookie ? req.headers.cookie : '';
  const out = {};
  header.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function setSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SEC}`
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
}

function getPool() {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) return null;
  if (!pgPool) {
    const { Pool } = require('pg');
    pgPool = new Pool({
      connectionString: dbUrl,
      ssl: dbUrl.includes('localhost') || dbUrl.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false }
    });
  }
  return pgPool;
}

function readLocalDb() {
  if (!fs.existsSync(LOCAL_DB_DIR)) {
    fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(LOCAL_DB_FILE)) {
    const adminPass = process.env.ADMIN_INIT_PASSWORD || 'Admin@123';
    const initial = {
      users: [
        {
          id: 'usr_admin_varun',
          name: 'Varun S T',
          email: 'varun.st@techmatrix.io',
          role: 'ADMIN',
          avatar: '👑',
          targetPace: 3,
          passwordHash: hashPassword(adminPass),
          createdAt: new Date().toISOString()
        }
      ],
      progress: {},
      drafts: {},
      submissions: {}
    };
    fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  return JSON.parse(fs.readFileSync(LOCAL_DB_FILE, 'utf8'));
}

function writeLocalDb(data) {
  if (!fs.existsSync(LOCAL_DB_DIR)) {
    fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
  }
  fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

async function ensurePostgresSchema() {
  const pool = getPool();
  if (!pool || schemaReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tm_users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      role TEXT NOT NULL DEFAULT 'STUDENT',
      avatar TEXT NOT NULL DEFAULT '👨‍💻',
      target_pace INTEGER NOT NULL DEFAULT 3,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS tm_progress (
      user_id TEXT NOT NULL REFERENCES tm_users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      solved_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
      xp INTEGER NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, track_id)
    );
    CREATE TABLE IF NOT EXISTS tm_drafts (
      user_id TEXT NOT NULL REFERENCES tm_users(id) ON DELETE CASCADE,
      challenge_id TEXT NOT NULL,
      code TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, challenge_id)
    );
    CREATE TABLE IF NOT EXISTS tm_submissions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES tm_users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      challenge_id TEXT NOT NULL,
      code TEXT NOT NULL,
      passed BOOLEAN NOT NULL,
      total_tests INTEGER NOT NULL,
      passed_tests INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const existingAdmin = await pool.query('SELECT id FROM tm_users WHERE LOWER(email) = LOWER($1)', ['varun.st@techmatrix.io']);
  if (existingAdmin.rows.length === 0) {
    const adminPass = process.env.ADMIN_INIT_PASSWORD || 'Admin@123';
    await pool.query(
      `INSERT INTO tm_users (id, name, email, role, avatar, target_pace, password_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (email) DO NOTHING`,
      ['usr_admin_varun', 'Varun S T', 'varun.st@techmatrix.io', 'ADMIN', '👑', 3, hashPassword(adminPass)]
    );
  }
  schemaReady = true;
}

function sanitizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    avatar: u.avatar,
    targetPace: u.targetPace || u.target_pace || 3,
    createdAt: u.createdAt || u.created_at
  };
}

async function getUserByEmail(email) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    const res = await pool.query('SELECT * FROM tm_users WHERE LOWER(email) = LOWER($1)', [email]);
    return res.rows[0] || null;
  }
  const db = readLocalDb();
  return db.users.find(u => u.email.toLowerCase() === String(email).toLowerCase()) || null;
}

async function getUserById(id) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    const res = await pool.query('SELECT * FROM tm_users WHERE id = $1', [id]);
    return res.rows[0] || null;
  }
  const db = readLocalDb();
  return db.users.find(u => u.id === id) || null;
}

async function getAuthenticatedUser(req) {
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE];
  const claims = verifySessionToken(token);
  if (!claims) return null;
  const user = await getUserById(claims.sub);
  return sanitizeUser(user);
}

async function listUsersWithStats() {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    const usersRes = await pool.query('SELECT id, name, email, role, avatar, target_pace, created_at FROM tm_users ORDER BY created_at ASC');
    const progRes = await pool.query('SELECT user_id, track_id, solved_ids FROM tm_progress');
    const subRes = await pool.query('SELECT id, user_id, track_id, challenge_id, code, passed, total_tests, passed_tests, created_at FROM tm_submissions ORDER BY created_at DESC');

    return usersRes.rows.map(u => {
      const userProg = progRes.rows.filter(p => p.user_id === u.id);
      const totalSolved = userProg.reduce((sum, p) => sum + (Array.isArray(p.solved_ids) ? p.solved_ids.length : 0), 0);
      const userSubs = subRes.rows.filter(s => s.user_id === u.id).slice(0, 50);
      return {
        user: sanitizeUser(u),
        totalSolved,
        submissionsCount: userSubs.length,
        lastActive: userSubs[0]?.created_at || u.created_at,
        submissions: userSubs.map(s => ({
          id: s.id,
          timestamp: s.created_at,
          trackId: s.track_id,
          challengeId: s.challenge_id,
          code: s.code,
          passed: s.passed,
          totalTests: s.total_tests,
          passedTests: s.passed_tests
        }))
      };
    });
  }

  const db = readLocalDb();
  return db.users.map(u => {
    const userProg = db.progress[u.id] || {};
    const totalSolved = Object.values(userProg).reduce((sum, p) => sum + (Array.isArray(p.solvedIds) ? p.solvedIds.length : 0), 0);
    const userSubs = (db.submissions[u.id] || []).slice(0, 50);
    return {
      user: sanitizeUser(u),
      totalSolved,
      submissionsCount: userSubs.length,
      lastActive: userSubs[0]?.timestamp || u.createdAt,
      submissions: userSubs
    };
  });
}

async function createUser({ name, email, role, avatar, password }) {
  const existing = await getUserByEmail(email);
  if (existing) {
    throw new Error('An account with this email already exists.');
  }
  const id = 'usr_' + Date.now().toString(36) + '_' + crypto.randomBytes(2).toString('hex');
  const passwordHash = hashPassword(password);
  const cleanRole = role === 'ADMIN' ? 'ADMIN' : 'STUDENT';
  const cleanAvatar = avatar || (cleanRole === 'ADMIN' ? '🛡️' : '👨‍💻');

  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    const res = await pool.query(
      `INSERT INTO tm_users (id, name, email, role, avatar, target_pace, password_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, name, email, role, avatar, target_pace, created_at`,
      [id, name, email, cleanRole, cleanAvatar, 3, passwordHash]
    );
    return sanitizeUser(res.rows[0]);
  }

  const db = readLocalDb();
  const newUser = {
    id,
    name,
    email,
    role: cleanRole,
    avatar: cleanAvatar,
    targetPace: 3,
    passwordHash,
    createdAt: new Date().toISOString()
  };
  db.users.push(newUser);
  writeLocalDb(db);
  return sanitizeUser(newUser);
}

async function updateUserPassword(userId, newPassword) {
  const passwordHash = hashPassword(newPassword);
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query('UPDATE tm_users SET password_hash = $1 WHERE id = $2', [passwordHash, userId]);
    return;
  }
  const db = readLocalDb();
  const u = db.users.find(x => x.id === userId);
  if (u) {
    u.passwordHash = passwordHash;
    writeLocalDb(db);
  }
}

async function resetUserProgress(userId) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query('DELETE FROM tm_progress WHERE user_id = $1', [userId]);
    await pool.query('DELETE FROM tm_drafts WHERE user_id = $1', [userId]);
    await pool.query('DELETE FROM tm_submissions WHERE user_id = $1', [userId]);
    return;
  }
  const db = readLocalDb();
  delete db.progress[userId];
  delete db.drafts[userId];
  delete db.submissions[userId];
  writeLocalDb(db);
}

async function deleteUser(userId) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query('DELETE FROM tm_users WHERE id = $1', [userId]);
    return;
  }
  const db = readLocalDb();
  db.users = db.users.filter(u => u.id !== userId);
  delete db.progress[userId];
  delete db.drafts[userId];
  delete db.submissions[userId];
  writeLocalDb(db);
}

async function getUserWorkspaceState(userId) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    const uRes = await pool.query('SELECT target_pace FROM tm_users WHERE id = $1', [userId]);
    const pRes = await pool.query('SELECT track_id, solved_ids, xp FROM tm_progress WHERE user_id = $1', [userId]);
    const dRes = await pool.query('SELECT challenge_id, code FROM tm_drafts WHERE user_id = $1', [userId]);
    const sRes = await pool.query('SELECT id, track_id, challenge_id, code, passed, total_tests, passed_tests, created_at FROM tm_submissions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [userId]);

    const progress = {};
    pRes.rows.forEach(r => {
      progress[r.track_id] = { solvedIds: r.solved_ids || [], xp: r.xp || 0 };
    });
    const drafts = {};
    dRes.rows.forEach(r => {
      drafts[r.challenge_id] = r.code;
    });
    const submissions = sRes.rows.map(s => ({
      id: s.id,
      timestamp: s.created_at,
      trackId: s.track_id,
      challengeId: s.challenge_id,
      code: s.code,
      passed: s.passed,
      totalTests: s.total_tests,
      passedTests: s.passed_tests
    }));
    return {
      targetPace: uRes.rows[0]?.target_pace || 3,
      progress,
      drafts,
      submissions
    };
  }

  const db = readLocalDb();
  const u = db.users.find(x => x.id === userId);
  return {
    targetPace: u?.targetPace || 3,
    progress: db.progress[userId] || {},
    drafts: db.drafts[userId] || {},
    submissions: (db.submissions[userId] || []).slice(0, 50)
  };
}

async function saveDraft(userId, challengeId, code) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query(
      `INSERT INTO tm_drafts (user_id, challenge_id, code, updated_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (user_id, challenge_id)
       DO UPDATE SET code = EXCLUDED.code, updated_at = NOW()`,
      [userId, challengeId, code]
    );
    return;
  }
  const db = readLocalDb();
  db.drafts[userId] = db.drafts[userId] || {};
  db.drafts[userId][challengeId] = code;
  writeLocalDb(db);
}

async function deleteDraft(userId, challengeId) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query('DELETE FROM tm_drafts WHERE user_id = $1 AND challenge_id = $2', [userId, challengeId]);
    return;
  }
  const db = readLocalDb();
  if (db.drafts[userId]) {
    delete db.drafts[userId][challengeId];
    writeLocalDb(db);
  }
}

async function recordSolved(userId, trackId, challengeId) {
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    const res = await pool.query('SELECT solved_ids FROM tm_progress WHERE user_id = $1 AND track_id = $2', [userId, trackId]);
    const current = res.rows[0] && Array.isArray(res.rows[0].solved_ids) ? res.rows[0].solved_ids : [];
    if (!current.includes(challengeId)) {
      current.push(challengeId);
    }
    await pool.query(
      `INSERT INTO tm_progress (user_id, track_id, solved_ids, updated_at)
       VALUES ($1, $2, $3::jsonb, NOW())
       ON CONFLICT (user_id, track_id)
       DO UPDATE SET solved_ids = EXCLUDED.solved_ids, updated_at = NOW()`,
      [userId, trackId, JSON.stringify(current)]
    );
    return current;
  }
  const db = readLocalDb();
  db.progress[userId] = db.progress[userId] || {};
  db.progress[userId][trackId] = db.progress[userId][trackId] || { solvedIds: [], xp: 0 };
  const solved = db.progress[userId][trackId].solvedIds;
  if (!solved.includes(challengeId)) solved.push(challengeId);
  writeLocalDb(db);
  return solved;
}

async function recordSubmission(userId, { trackId, challengeId, code, passed, totalTests, passedTests }) {
  const id = 'sub_' + Date.now().toString(36) + '_' + crypto.randomBytes(2).toString('hex');
  const entry = {
    id,
    timestamp: new Date().toISOString(),
    trackId,
    challengeId,
    code,
    passed: Boolean(passed),
    totalTests: Number(totalTests) || 0,
    passedTests: Number(passedTests) || 0
  };
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query(
      `INSERT INTO tm_submissions (id, user_id, track_id, challenge_id, code, passed, total_tests, passed_tests)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [id, userId, trackId, challengeId, code, entry.passed, entry.totalTests, entry.passedTests]
    );
    return entry;
  }
  const db = readLocalDb();
  db.submissions[userId] = db.submissions[userId] || [];
  db.submissions[userId].unshift(entry);
  if (db.submissions[userId].length > 50) db.submissions[userId].pop();
  writeLocalDb(db);
  return entry;
}

async function setTargetPace(userId, pace) {
  const clamped = Math.max(1, Math.min(25, Math.round(Number(pace) || 3)));
  const pool = getPool();
  if (pool) {
    await ensurePostgresSchema();
    await pool.query('UPDATE tm_users SET target_pace = $1 WHERE id = $2', [clamped, userId]);
    return clamped;
  }
  const db = readLocalDb();
  const u = db.users.find(x => x.id === userId);
  if (u) {
    u.targetPace = clamped;
    writeLocalDb(db);
  }
  return clamped;
}

module.exports = {
  hashPassword,
  verifyPassword,
  signSessionToken,
  setSessionCookie,
  clearSessionCookie,
  getUserByEmail,
  getUserById,
  getAuthenticatedUser,
  listUsersWithStats,
  createUser,
  updateUserPassword,
  resetUserProgress,
  deleteUser,
  getUserWorkspaceState,
  saveDraft,
  deleteDraft,
  recordSolved,
  recordSubmission,
  setTargetPace,
  sanitizeUser,
  isPostgresEnabled: () => Boolean(getDatabaseUrl())
};
