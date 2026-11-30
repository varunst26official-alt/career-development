'use strict';

const db = require('../lib/db');
const { sendJson, readJsonBody, getQueryParam } = require('../lib/http-utils');

module.exports = async function handler(req, res) {
  try {
    const action = getQueryParam(req, 'action') || (req.method === 'GET' ? 'me' : 'login');

    if (req.method === 'GET' && action === 'me') {
      const user = await db.getAuthenticatedUser(req);
      if (!user) {
        return sendJson(res, 200, { authenticated: false, user: null, dbMode: db.isPostgresEnabled() ? 'postgres' : 'local-file' });
      }
      const workspace = await db.getUserWorkspaceState(user.id);
      return sendJson(res, 200, {
        authenticated: true,
        user,
        workspace,
        dbMode: db.isPostgresEnabled() ? 'postgres' : 'local-file'
      });
    }

    if (req.method === 'POST' && action === 'login') {
      const body = await readJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');

      if (!email || !password) {
        return sendJson(res, 400, { error: 'Email and password are required.' });
      }

      const rawUser = await db.getUserByEmail(email);
      if (!rawUser || !db.verifyPassword(password, rawUser.passwordHash || rawUser.password_hash)) {
        return sendJson(res, 401, { error: 'Invalid email or password.' });
      }

      const safeUser = db.sanitizeUser(rawUser);
      const token = db.signSessionToken(safeUser);
      db.setSessionCookie(res, token);
      const workspace = await db.getUserWorkspaceState(safeUser.id);
      return sendJson(res, 200, { authenticated: true, user: safeUser, workspace });
    }

    if (req.method === 'POST' && action === 'logout') {
      db.clearSessionCookie(res);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && action === 'change-password') {
      const authUser = await db.getAuthenticatedUser(req);
      if (!authUser) return sendJson(res, 401, { error: 'Authentication required.' });

      const body = await readJsonBody(req);
      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      if (newPassword.length < 6) {
        return sendJson(res, 400, { error: 'New password must be at least 6 characters.' });
      }

      const rawUser = await db.getUserById(authUser.id);
      if (!rawUser || !db.verifyPassword(currentPassword, rawUser.passwordHash || rawUser.password_hash)) {
        return sendJson(res, 403, { error: 'Current password is incorrect.' });
      }

      await db.updateUserPassword(authUser.id, newPassword);
      return sendJson(res, 200, { ok: true });
    }

    return sendJson(res, 405, { error: 'Method or action not allowed.' });
  } catch (err) {
    console.error('[api/auth]', err);
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
};
