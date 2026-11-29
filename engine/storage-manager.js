/**
 * Dataford Academy - Storage & RBAC Engine
 * Provides multi-user isolation, admin controls, progress tracking, and code persistence.
 */
(function(window) {
  'use strict';

  const STORAGE_KEYS = {
    USERS: 'lms_users_roster',
    CURRENT_USER: 'lms_current_user_id',
    TRACK_LIST: 'lms_registered_tracks'
  };

  const DEFAULT_ADMIN = {
    id: 'user_admin_varun',
    name: 'Varun S T',
    role: 'ADMIN',
    email: 'varun.st@techmatrix.io',
    avatar: '👑',
    title: 'Lead Decoupled Architect & Super Admin',
    createdAt: new Date().toISOString()
  };

  const DEFAULT_STUDENT = {
    id: 'user_student_alex',
    name: 'Alex Kumar',
    role: 'STUDENT',
    email: 'alex.kumar@techmatrix.io',
    avatar: '🚀',
    title: 'Full-Stack Engineering Apprentice',
    createdAt: new Date().toISOString()
  };

  class LMSStorageManager {
    constructor() {
      this.initRoster();
    }

    initRoster() {
      const existing = localStorage.getItem(STORAGE_KEYS.USERS);
      if (!existing) {
        const initialRoster = [DEFAULT_ADMIN, DEFAULT_STUDENT];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialRoster));
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, DEFAULT_ADMIN.id);
      }
    }

    getAllUsers() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
      } catch (e) {
        return [DEFAULT_ADMIN];
      }
    }

    getCurrentUser() {
      const currentId = localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || DEFAULT_ADMIN.id;
      const users = this.getAllUsers();
      const user = users.find(u => u.id === currentId);
      return user || users[0] || DEFAULT_ADMIN;
    }

    isAdmin() {
      const user = this.getCurrentUser();
      return user && user.role === 'ADMIN';
    }

    setCurrentUser(userId) {
      const users = this.getAllUsers();
      const exists = users.some(u => u.id === userId);
      if (exists) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId);
        return true;
      }
      return false;
    }

    createUser({ name, email, role = 'STUDENT', avatar = '👨‍💻', title = 'Software Engineer' }) {
      const users = this.getAllUsers();
      const id = 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 6);
      const newUser = {
        id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: role.toUpperCase() === 'ADMIN' ? 'ADMIN' : 'STUDENT',
        avatar,
        title: title.trim(),
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      return newUser;
    }

    updateUser(userId, updates) {
      const users = this.getAllUsers();
      const index = users.findIndex(u => u.id === userId);
      if (index === -1) return false;

      // Prevent demoting the primary admin if only 1 admin remains
      if (users[index].id === DEFAULT_ADMIN.id && updates.role === 'STUDENT') {
        const adminCount = users.filter(u => u.role === 'ADMIN').length;
        if (adminCount <= 1) {
          throw new Error('Cannot demote the primary super admin.');
        }
      }

      users[index] = { ...users[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      return users[index];
    }

    deleteUser(userId) {
      if (userId === DEFAULT_ADMIN.id) {
        throw new Error('The default super admin account cannot be deleted.');
      }
      let users = this.getAllUsers();
      users = users.filter(u => u.id !== userId);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

      // Clean up all user storage keys
      const prefix = `lms_user_${userId}_`;
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));

      // If current user was deleted, switch to default admin
      if (localStorage.getItem(STORAGE_KEYS.CURRENT_USER) === userId) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, DEFAULT_ADMIN.id);
      }
      return true;
    }

    // --- User Progress Persistence ---

    getUserProgressKey(userId, trackId) {
      return `lms_user_${userId}_progress_${trackId}`;
    }

    getUserProgress(userId, trackId) {
      const key = this.getUserProgressKey(userId, trackId);
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : { solvedIds: [], xp: 0, streak: 0, lastActivity: null };
      } catch (e) {
        return { solvedIds: [], xp: 0, streak: 0, lastActivity: null };
      }
    }

    recordSolved(userId, trackId, challengeId, xpEarned = 100) {
      const progress = this.getUserProgress(userId, trackId);
      if (!progress.solvedIds.includes(challengeId)) {
        progress.solvedIds.push(challengeId);
        progress.xp = (progress.xp || 0) + xpEarned;
        progress.lastActivity = new Date().toISOString();
        localStorage.setItem(this.getUserProgressKey(userId, trackId), JSON.stringify(progress));
      }
      return progress;
    }

    resetUserProgress(userId, trackId = null) {
      if (trackId) {
        localStorage.removeItem(this.getUserProgressKey(userId, trackId));
      } else {
        // Reset all tracks for user
        const prefix = `lms_user_${userId}_progress_`;
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(prefix)) keys.push(k);
        }
        keys.forEach(k => localStorage.removeItem(k));
      }
    }

    // --- User Code Drafts ---

    getUserCodeKey(userId, challengeId) {
      return `lms_user_${userId}_code_${challengeId}`;
    }

    getUserCode(userId, challengeId) {
      return localStorage.getItem(this.getUserCodeKey(userId, challengeId)) || null;
    }

    saveUserCode(userId, challengeId, code) {
      localStorage.setItem(this.getUserCodeKey(userId, challengeId), code);
    }

    resetUserCode(userId, challengeId) {
      localStorage.removeItem(this.getUserCodeKey(userId, challengeId));
    }

    // --- Submissions Audit Trail (for Admin Inspection) ---

    getSubmissionsKey(userId) {
      return `lms_user_${userId}_submissions`;
    }

    getUserSubmissions(userId) {
      try {
        const raw = localStorage.getItem(this.getSubmissionsKey(userId));
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    logSubmission(userId, { challengeId, trackId, code, passed, totalTests, passedTests }) {
      const submissions = this.getUserSubmissions(userId);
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
      submissions.unshift(entry);
      // Keep last 50 submissions to manage local quota
      if (submissions.length > 50) submissions.pop();
      localStorage.setItem(this.getSubmissionsKey(userId), JSON.stringify(submissions));
      return entry;
    }

    // --- Aggregate Platform Metrics (for Admin Dashboard) ---

    getPlatformAnalytics() {
      const users = this.getAllUsers();
      const analytics = {
        totalUsers: users.length,
        adminCount: users.filter(u => u.role === 'ADMIN').length,
        studentCount: users.filter(u => u.role === 'STUDENT').length,
        userStats: []
      };

      users.forEach(user => {
        let totalSolved = 0;
        let totalXp = 0;
        // Search all progress keys for this user
        const prefix = `lms_user_${user.id}_progress_`;
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith(prefix)) {
            try {
              const data = JSON.parse(localStorage.getItem(key));
              if (data && Array.isArray(data.solvedIds)) {
                totalSolved += data.solvedIds.length;
                totalXp += (data.xp || 0);
              }
            } catch (e) {}
          }
        }
        const submissions = this.getUserSubmissions(user.id);
        analytics.userStats.push({
          user,
          totalSolved,
          totalXp,
          submissionsCount: submissions.length,
          lastActive: submissions[0]?.timestamp || user.createdAt
        });
      });

      return analytics;
    }

    getUserTargetPace(userId) {
      const raw = localStorage.getItem(`lms_user_${userId}_target_pace`);
      const parsed = raw ? parseFloat(raw) : NaN;
      return Number.isFinite(parsed) && parsed >= 1 ? parsed : null;
    }

    setUserTargetPace(userId, pace) {
      const clamped = Math.max(1, Math.min(25, Math.round(pace)));
      localStorage.setItem(`lms_user_${userId}_target_pace`, String(clamped));
      return clamped;
    }

    getUserGoalETA(userId, totalGoalUnits = 350) {
      const user = this.getAllUsers().find(u => u.id === userId) || null;
      const analytics = this.getPlatformAnalytics();
      const stat = analytics.userStats.find(s => s.user.id === userId);
      const totalSolved = stat ? stat.totalSolved : 0;
      const remaining = Math.max(0, totalGoalUnits - totalSolved);
      const percent = totalGoalUnits > 0 ? Math.min(100, Math.round((totalSolved / totalGoalUnits) * 100)) : 0;
      const customPace = this.getUserTargetPace(userId);

      if (remaining === 0) {
        return {
          completed: true,
          isBaseline: false,
          totalSolved,
          totalGoalUnits,
          remaining: 0,
          percent: 100,
          pacePerDay: customPace || totalSolved,
          daysLeft: 0,
          etaDateStr: 'Goal Completed!',
          tooltip: `All ${totalGoalUnits} units completed!`
        };
      }

      const createdMs = user && user.createdAt ? new Date(user.createdAt).getTime() : Date.now();
      const daysActive = Math.max(1, Math.ceil((Date.now() - createdMs) / 86400000));
      const isBaseline = totalSolved === 0 && !customPace;
      const pacePerDay = customPace || (totalSolved === 0 ? 3 : Math.max(1, Math.round(totalSolved / daysActive)));
      const daysLeft = Math.ceil(remaining / pacePerDay);
      const etaDate = new Date(Date.now() + daysLeft * 86400000);
      const etaDateStr = etaDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

      return {
        completed: false,
        isBaseline,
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

    // --- Data Export & Import ---

    exportUserData(userId) {
      const users = this.getAllUsers();
      const user = users.find(u => u.id === userId);
      if (!user) return null;

      const userDump = {
        user,
        progress: {},
        codes: {},
        submissions: this.getUserSubmissions(userId),
        exportedAt: new Date().toISOString(),
        formatVersion: '1.0'
      };

      const prefixProg = `lms_user_${userId}_progress_`;
      const prefixCode = `lms_user_${userId}_code_`;

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefixProg)) {
          const trackId = key.replace(prefixProg, '');
          userDump.progress[trackId] = JSON.parse(localStorage.getItem(key));
        } else if (key && key.startsWith(prefixCode)) {
          const challengeId = key.replace(prefixCode, '');
          userDump.codes[challengeId] = localStorage.getItem(key);
        }
      }

      return JSON.stringify(userDump, null, 2);
    }

    importUserData(jsonString) {
      try {
        const data = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
        if (!data.user || !data.user.id) {
          throw new Error('Invalid backup format: missing user metadata.');
        }

        const users = this.getAllUsers();
        const existingIdx = users.findIndex(u => u.id === data.user.id);
        if (existingIdx >= 0) {
          users[existingIdx] = data.user;
        } else {
          users.push(data.user);
        }
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

        // Restore progress
        if (data.progress) {
          Object.keys(data.progress).forEach(trackId => {
            localStorage.setItem(
              this.getUserProgressKey(data.user.id, trackId),
              JSON.stringify(data.progress[trackId])
            );
          });
        }

        // Restore codes
        if (data.codes) {
          Object.keys(data.codes).forEach(chalId => {
            localStorage.setItem(
              this.getUserCodeKey(data.user.id, chalId),
              data.codes[chalId]
            );
          });
        }

        // Restore submissions
        if (Array.isArray(data.submissions)) {
          localStorage.setItem(
            this.getSubmissionsKey(data.user.id),
            JSON.stringify(data.submissions)
          );
        }

        return data.user;
      } catch (err) {
        console.error('Data import failed:', err);
        throw err;
      }
    }
  }

  // Export singleton to global scope
  window.LMSStorage = new LMSStorageManager();
})(window);
