'use strict';

const db = require('../lib/db');
const { sendJson, readJsonBody } = require('../lib/http-utils');

module.exports = async function handler(req, res) {
  try {
    const authUser = await db.getAuthenticatedUser(req);
    if (!authUser) return sendJson(res, 401, { error: 'Authentication required.' });

    if (req.method === 'GET') {
      const workspace = await db.getUserWorkspaceState(authUser.id);
      return sendJson(res, 200, workspace);
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const action = String(body.action || '');

      if (action === 'saveDraft') {
        await db.saveDraft(authUser.id, String(body.challengeId || ''), String(body.code || ''));
        return sendJson(res, 200, { ok: true });
      }

      if (action === 'deleteDraft') {
        await db.deleteDraft(authUser.id, String(body.challengeId || ''));
        return sendJson(res, 200, { ok: true });
      }

      if (action === 'recordSolved') {
        const solvedIds = await db.recordSolved(
          authUser.id,
          String(body.trackId || ''),
          String(body.challengeId || '')
        );
        return sendJson(res, 200, { ok: true, solvedIds });
      }

      if (action === 'recordSubmission') {
        const entry = await db.recordSubmission(authUser.id, {
          trackId: String(body.trackId || ''),
          challengeId: String(body.challengeId || ''),
          code: String(body.code || ''),
          passed: Boolean(body.passed),
          totalTests: Number(body.totalTests) || 0,
          passedTests: Number(body.passedTests) || 0
        });
        return sendJson(res, 201, { ok: true, entry });
      }

      if (action === 'setTargetPace') {
        const pace = await db.setTargetPace(authUser.id, body.pace);
        return sendJson(res, 200, { ok: true, targetPace: pace });
      }

      return sendJson(res, 400, { error: 'Unknown progress action.' });
    }

    return sendJson(res, 405, { error: 'Method not allowed.' });
  } catch (err) {
    console.error('[api/progress]', err);
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
};
