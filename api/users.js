'use strict';

const db = require('../lib/db');
const { sendJson, readJsonBody, getQueryParam } = require('../lib/http-utils');

module.exports = async function handler(req, res) {
  try {
    const authUser = await db.getAuthenticatedUser(req);
    if (!authUser) return sendJson(res, 401, { error: 'Authentication required.' });
    if (authUser.role !== 'ADMIN') return sendJson(res, 403, { error: 'Admin access required.' });

    if (req.method === 'GET') {
      const userStats = await db.listUsersWithStats();
      return sendJson(res, 200, {
        totalUsers: userStats.length,
        adminCount: userStats.filter(s => s.user.role === 'ADMIN').length,
        studentCount: userStats.filter(s => s.user.role === 'STUDENT').length,
        userStats
      });
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const role = body.role === 'ADMIN' ? 'ADMIN' : 'STUDENT';
      const avatar = String(body.avatar || '').trim();

      if (!name || !email) {
        return sendJson(res, 400, { error: 'Name and email are required.' });
      }
      if (password.length < 6) {
        return sendJson(res, 400, { error: 'Initial password must be at least 6 characters.' });
      }

      const created = await db.createUser({ name, email, role, avatar, password });
      return sendJson(res, 201, { user: created });
    }

    if (req.method === 'PATCH') {
      const body = await readJsonBody(req);
      const userId = String(body.userId || '');
      const action = String(body.action || '');
      if (!userId) return sendJson(res, 400, { error: 'userId is required.' });

      if (action === 'reset-password') {
        const newPassword = String(body.newPassword || '');
        if (newPassword.length < 6) {
          return sendJson(res, 400, { error: 'New password must be at least 6 characters.' });
        }
        await db.updateUserPassword(userId, newPassword);
        return sendJson(res, 200, { ok: true });
      }

      if (action === 'reset-progress') {
        await db.resetUserProgress(userId);
        return sendJson(res, 200, { ok: true });
      }

      return sendJson(res, 400, { error: 'Unknown PATCH action.' });
    }

    if (req.method === 'DELETE') {
      const userId = getQueryParam(req, 'userId');
      if (!userId) return sendJson(res, 400, { error: 'userId is required.' });
      if (userId === authUser.id) {
        return sendJson(res, 400, { error: 'You cannot delete your own active admin account.' });
      }
      await db.deleteUser(userId);
      return sendJson(res, 200, { ok: true });
    }

    return sendJson(res, 405, { error: 'Method not allowed.' });
  } catch (err) {
    console.error('[api/users]', err);
    const status = err.message && err.message.includes('already exists') ? 409 : 500;
    return sendJson(res, status, { error: err.message || 'Internal server error' });
  }
};
