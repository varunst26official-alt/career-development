/**
 * Techmatrix Academy - Cloud-Synced Storage & Auth Client
 * Communicates with standalone /api/auth, /api/users, and /api/progress endpoints
 * while keeping an in-memory workspace cache for synchronous UI rendering.
 */
(function(window) {
  'use strict';

  class LMSStorageManager {
    constructor() {
      this.authenticated = false;
      this.currentUser = null;
      this.dbMode = 'unknown';
      this.workspace = {
        targetPace: 3,
        progress: {},
        drafts: {},
        submissions: []
      };
      this.adminAnalytics = {
        totalUsers: 0,
        adminCount: 0,
        studentCount: 0,
        userStats: []
      };
    }

    async apiRequest(url, options = {}) {
      const res = await fetch(url, {
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        },
        ...options
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      return data;
    }

    async initSession() {
      try {
        const data = await this.apiRequest('/api/auth?action=me', { method: 'GET' });
        this.dbMode = data.dbMode || 'unknown';
        if (data.authenticated && data.user) {
          this.authenticated = true;
          this.currentUser = data.user;
          this.workspace = data.workspace || { targetPace: 3, progress: {}, drafts: {}, submissions: [] };
        } else {
          this.authenticated = false;
          this.currentUser = null;
          this.workspace = { targetPace: 3, progress: {}, drafts: {}, submissions: [] };
        }
      } catch (err) {
        console.error('[LMSStorage] Failed to initialize session:', err);
        this.authenticated = false;
        this.currentUser = null;
      }
      return this.currentUser;
    }

    async login(email, password) {
      const data = await this.apiRequest('/api/auth?action=login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      this.authenticated = true;
      this.currentUser = data.user;
      this.workspace = data.workspace || { targetPace: 3, progress: {}, drafts: {}, submissions: [] };
      return this.currentUser;
    }

    async logout() {
      await this.apiRequest('/api/auth?action=logout', { method: 'POST', body: '{}' });
      this.authenticated = false;
      this.currentUser = null;
      this.workspace = { targetPace: 3, progress: {}, drafts: {}, submissions: [] };
      this.adminAnalytics = { totalUsers: 0, adminCount: 0, studentCount: 0, userStats: [] };
    }

    async changePassword(currentPassword, newPassword) {
      return this.apiRequest('/api/auth?action=change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword })
      });
    }

    getCurrentUser() {
      return this.currentUser;
    }

    isCurrentUserAdmin() {
      return Boolean(this.currentUser && this.currentUser.role === 'ADMIN');
    }

    // --- Progress, Drafts, Submissions & Pace (Cache + Async Backend Sync) ---

    getUserProgress(userId, trackId) {
      if (this.currentUser && userId === this.currentUser.id) {
        return this.workspace.progress[trackId] || { solvedIds: [], xp: 0 };
      }
      return { solvedIds: [], xp: 0 };
    }

    recordSolved(userId, trackId, challengeId) {
      if (!this.currentUser || userId !== this.currentUser.id) return { solvedIds: [] };
      if (!this.workspace.progress[trackId]) {
        this.workspace.progress[trackId] = { solvedIds: [], xp: 0 };
      }
      const prog = this.workspace.progress[trackId];
      if (!prog.solvedIds.includes(challengeId)) {
        prog.solvedIds.push(challengeId);
        this.apiRequest('/api/progress', {
          method: 'POST',
          body: JSON.stringify({ action: 'recordSolved', trackId, challengeId })
        }).catch(err => console.error('[LMSStorage] recordSolved sync error:', err));
      }
      return prog;
    }

    getUserCode(userId, challengeId) {
      if (this.currentUser && userId === this.currentUser.id) {
        const val = this.workspace.drafts[challengeId];
        return val !== undefined ? val : null;
      }
      return null;
    }

    saveUserCode(userId, challengeId, code) {
      if (!this.currentUser || userId !== this.currentUser.id) return;
      this.workspace.drafts[challengeId] = code;
      clearTimeout(this._draftTimer);
      this._draftTimer = setTimeout(() => {
        this.apiRequest('/api/progress', {
          method: 'POST',
          body: JSON.stringify({ action: 'saveDraft', challengeId, code })
        }).catch(err => console.error('[LMSStorage] saveDraft sync error:', err));
      }, 450);
    }

    resetUserCode(userId, challengeId) {
      if (!this.currentUser || userId !== this.currentUser.id) return;
      delete this.workspace.drafts[challengeId];
      this.apiRequest('/api/progress', {
        method: 'POST',
        body: JSON.stringify({ action: 'deleteDraft', challengeId })
      }).catch(err => console.error('[LMSStorage] deleteDraft sync error:', err));
    }

    getUserSubmissions(userId) {
      if (this.currentUser && userId === this.currentUser.id) {
        return this.workspace.submissions || [];
      }
      const stat = (this.adminAnalytics.userStats || []).find(s => s.user.id === userId);
      return stat ? (stat.submissions || []) : [];
    }

    recordSubmission(userId, trackId, challengeId, code, passed, totalTests, passedTests) {
      if (!this.currentUser || userId !== this.currentUser.id) return null;
      const entry = {
        id: 'sub_' + Date.now().toString(36),
        timestamp: new Date().toISOString(),
        challengeId,
        trackId,
        code,
        passed,
        totalTests,
        passedTests
      };
      this.workspace.submissions.unshift(entry);
      if (this.workspace.submissions.length > 50) this.workspace.submissions.pop();

      this.apiRequest('/api/progress', {
        method: 'POST',
        body: JSON.stringify({
          action: 'recordSubmission',
          trackId,
          challengeId,
          code,
          passed,
          totalTests,
          passedTests
        })
      }).catch(err => console.error('[LMSStorage] recordSubmission sync error:', err));

      return entry;
    }

    getUserTargetPace(userId) {
      if (this.currentUser && userId === this.currentUser.id) {
        return this.workspace.targetPace || 3;
      }
      const stat = (this.adminAnalytics.userStats || []).find(s => s.user.id === userId);
      return stat && stat.user ? (stat.user.targetPace || 3) : 3;
    }

    setUserTargetPace(userId, pace) {
      const clamped = Math.max(1, Math.min(25, Math.round(Number(pace) || 3)));
      if (this.currentUser && userId === this.currentUser.id) {
        this.workspace.targetPace = clamped;
        this.apiRequest('/api/progress', {
          method: 'POST',
          body: JSON.stringify({ action: 'setTargetPace', pace: clamped })
        }).catch(err => console.error('[LMSStorage] setTargetPace sync error:', err));
      }
      return clamped;
    }

    getUserTotalSolved(userId) {
      if (this.currentUser && userId === this.currentUser.id) {
        return Object.values(this.workspace.progress || {}).reduce(
          (sum, p) => sum + (Array.isArray(p.solvedIds) ? p.solvedIds.length : 0),
          0
        );
      }
      const stat = (this.adminAnalytics.userStats || []).find(s => s.user.id === userId);
      return stat ? stat.totalSolved : 0;
    }

    getUserGoalETA(userId, totalGoalUnits = 350) {
      const user = (this.currentUser && this.currentUser.id === userId)
        ? this.currentUser
        : ((this.adminAnalytics.userStats || []).find(s => s.user.id === userId)?.user || null);
      const totalSolved = this.getUserTotalSolved(userId);
      const remaining = Math.max(0, totalGoalUnits - totalSolved);
      const percent = totalGoalUnits > 0 ? Math.min(100, Math.round((totalSolved / totalGoalUnits) * 100)) : 0;
      const pacePerDay = this.getUserTargetPace(userId) || 3;

      if (remaining === 0) {
        return {
          completed: true,
          isBaseline: false,
          totalSolved,
          totalGoalUnits,
          remaining: 0,
          percent: 100,
          pacePerDay,
          daysLeft: 0,
          etaDateStr: 'Goal Completed!',
          tooltip: `All ${totalGoalUnits} units completed!`
        };
      }

      const daysLeft = Math.ceil(remaining / pacePerDay);
      const etaDate = new Date(Date.now() + daysLeft * 86400000);
      const etaDateStr = etaDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

      return {
        completed: false,
        isBaseline: totalSolved === 0,
        totalSolved,
        totalGoalUnits,
        remaining,
        percent,
        pacePerDay,
        daysLeft,
        etaDateStr,
        tooltip: `At ${pacePerDay} units/day (${totalSolved}/${totalGoalUnits} solved, ~${daysLeft} days left)`
      };
    }

    // --- Admin API Operations ---

    async fetchAdminAnalytics() {
      const data = await this.apiRequest('/api/users', { method: 'GET' });
      this.adminAnalytics = data;
      return data;
    }

    getPlatformAnalytics() {
      return this.adminAnalytics;
    }

    getAllUsers() {
      return (this.adminAnalytics.userStats || []).map(s => s.user);
    }

    async createUser({ name, email, role, avatar, password }) {
      const data = await this.apiRequest('/api/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, role, avatar, password })
      });
      await this.fetchAdminAnalytics();
      return data.user;
    }

    async resetUserPassword(userId, newPassword) {
      await this.apiRequest('/api/users', {
        method: 'PATCH',
        body: JSON.stringify({ userId, action: 'reset-password', newPassword })
      });
    }

    async resetUserProgress(userId) {
      await this.apiRequest('/api/users', {
        method: 'PATCH',
        body: JSON.stringify({ userId, action: 'reset-progress' })
      });
      if (this.currentUser && this.currentUser.id === userId) {
        this.workspace = { targetPace: this.workspace.targetPace || 3, progress: {}, drafts: {}, submissions: [] };
      }
      await this.fetchAdminAnalytics();
    }

    async deleteUser(userId) {
      await this.apiRequest(`/api/users?userId=${encodeURIComponent(userId)}`, { method: 'DELETE' });
      await this.fetchAdminAnalytics();
    }

    exportUserData(userId) {
      const stat = (this.adminAnalytics.userStats || []).find(s => s.user.id === userId);
      if (!stat) return null;
      return JSON.stringify(stat, null, 2);
    }
  }

  window.LMSStorage = new LMSStorageManager();
})(window);
