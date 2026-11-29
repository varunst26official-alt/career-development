/**
 * Techmatrix Academy - Admin Management Console & User Switcher UI
 * Provides the interactive UI for Super Admin control, student inspection, and user account creation.
 */
(function(window) {
  'use strict';

  class LMSAdminConsole {
    constructor() {
      this.initEvents();
    }

    initEvents() {
      // Esc key closes any open modals
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeAllModals();
        }
      });
    }

    closeAllModals() {
      const modals = document.querySelectorAll('.lms-modal-backdrop');
      modals.forEach(m => m.style.display = 'none');
    }

    // --- User Switcher Bar Rendering ---
    renderUserSwitcherPill(containerId = 'user-switcher-container') {
      const container = document.getElementById(containerId);
      if (!container) return;

      const currentUser = window.LMSStorage.getCurrentUser();
      const isAdmin = currentUser.role === 'ADMIN';

      container.innerHTML = `
        <div class="user-pill" onclick="window.LMSAdmin.openUserModal()" title="Current Profile: ${currentUser.name} (${currentUser.role})">
          <span class="user-avatar">${currentUser.avatar}</span>
          <div class="user-meta">
            <span class="user-name">${currentUser.name}</span>
            <span class="user-role-badge ${isAdmin ? 'role-admin' : 'role-student'}">${currentUser.role}</span>
          </div>
          <span class="dropdown-chevron">▾</span>
        </div>
        ${isAdmin ? `
          <button class="btn-admin-panel" onclick="window.LMSAdmin.openAdminModal()">
            🛡️ Admin Center
          </button>
        ` : ''}
      `;
    }

    // --- Profile & User Switcher Modal ---
    openUserModal() {
      let modal = document.getElementById('lms-user-switch-modal');
      if (!modal) {
        modal = this.createUserSwitchModal();
      }
      this.refreshUserSwitchModalContent();
      modal.style.display = 'flex';
    }

    createUserSwitchModal() {
      const modal = document.createElement('div');
      modal.id = 'lms-user-switch-modal';
      modal.className = 'lms-modal-backdrop';
      modal.innerHTML = `
        <div class="lms-modal-content">
          <div class="lms-modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 20px;">👥</span>
              <div>
                <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #1E293B;">Switch Account / Manage Profiles</h3>
                <p style="margin: 0; font-size: 12px; color: #64748B;">Isolated progress, Goal ETA, and code drafts for each learner</p>
              </div>
            </div>
            <button class="lms-modal-close" onclick="document.getElementById('lms-user-switch-modal').style.display='none'">&times;</button>
          </div>
          <div class="lms-modal-body" id="user-switch-modal-body"></div>
          <div class="lms-modal-footer">
            <button class="btn-secondary" onclick="window.LMSAdmin.openCreateUserForm()">+ Create New Learner Account</button>
            <button class="btn-primary" onclick="document.getElementById('lms-user-switch-modal').style.display='none'">Close</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      return modal;
    }

    refreshUserSwitchModalContent() {
      const body = document.getElementById('user-switch-modal-body');
      if (!body) return;

      const users = window.LMSStorage.getAllUsers();
      const current = window.LMSStorage.getCurrentUser();

      body.innerHTML = `
        <div class="user-roster-list">
          ${users.map(u => {
            const isCurrent = u.id === current.id;
            const progress = window.LMSStorage.getPlatformAnalytics().userStats.find(s => s.user.id === u.id) || { totalSolved: 0 };
            const eta = window.LMSStorage.getUserGoalETA ? window.LMSStorage.getUserGoalETA(u.id, 350) : { etaDateStr: '—' };
            return `
              <div class="user-roster-item ${isCurrent ? 'active-user-item' : ''}">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <span style="font-size: 26px;">${u.avatar}</span>
                  <div>
                    <div style="display: flex; align-items: center; gap: 6px;">
                      <strong style="color: #1E293B; font-size: 14px;">${u.name}</strong>
                      <span class="user-role-badge ${u.role === 'ADMIN' ? 'role-admin' : 'role-student'}">${u.role}</span>
                      ${isCurrent ? '<span style="font-size: 11px; font-weight: 700; color: #10B981; background: #ECFDF5; padding: 1px 6px; border-radius: 4px;">ACTIVE</span>' : ''}
                    </div>
                    <div style="font-size: 11.5px; color: #64748B;">${u.email} • ${u.title || 'Engineer'}</div>
                    <div style="font-size: 11px; color: #8B5CF6; font-weight: 600; margin-top: 3px;">
                      🎯 ${progress.totalSolved}/350 Tasks Solved • 📅 ETA: ${eta.etaDateStr}
                    </div>
                  </div>
                </div>
                <div>
                  ${!isCurrent ? `
                    <button class="btn-switch-user" onclick="window.LMSAdmin.selectUser('${u.id}')">
                      Switch to Profile
                    </button>
                  ` : `
                    <button class="btn-active-check" disabled>✓ Active</button>
                  `}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    selectUser(userId) {
      window.LMSStorage.setCurrentUser(userId);
      this.closeAllModals();
      if (window.LMSCore && typeof window.LMSCore.reloadActiveUserProfile === 'function') {
        window.LMSCore.reloadActiveUserProfile();
      } else {
        window.location.reload();
      }
    }

    // --- Create User Form Modal ---
    openCreateUserForm() {
      let modal = document.getElementById('lms-create-user-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lms-create-user-modal';
        modal.className = 'lms-modal-backdrop';
        modal.innerHTML = `
          <div class="lms-modal-content" style="max-width: 520px;">
            <div class="lms-modal-header">
              <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #1E293B;">Add New Learner Account</h3>
              <button class="lms-modal-close" onclick="document.getElementById('lms-create-user-modal').style.display='none'">&times;</button>
            </div>
            <div class="lms-modal-body">
              <form id="create-user-form" onsubmit="window.LMSAdmin.handleCreateUserSubmit(event)">
                <div class="form-group">
                  <label>Full Name</label>
                  <input type="text" id="new-user-name" required placeholder="e.g. Priya Sharma" class="form-input" />
                </div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input type="email" id="new-user-email" required placeholder="priya@company.com" class="form-input" />
                </div>
                <div class="form-group">
                  <label>Role</label>
                  <select id="new-user-role" class="form-input">
                    <option value="STUDENT">Student / Learner (Code & Progress Tracked)</option>
                    <option value="ADMIN">Super Admin (Can inspect code, reset users & manage roster)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Current Title / Target Goal</label>
                  <input type="text" id="new-user-title" placeholder="e.g. Associate React Developer" class="form-input" />
                </div>
                <div class="form-group">
                  <label>Profile Avatar</label>
                  <div class="avatar-picker">
                    ${['👨‍💻', '👩‍💻', '🚀', '👑', '⚡', '🧠', '💡', '🛡️', '🎯', '🔥'].map((av, idx) => `
                      <label class="avatar-option">
                        <input type="radio" name="new-user-avatar" value="${av}" ${idx === 0 ? 'checked' : ''} />
                        <span class="avatar-icon">${av}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                  <button type="button" class="btn-secondary" onclick="document.getElementById('lms-create-user-modal').style.display='none'">Cancel</button>
                  <button type="submit" class="btn-primary">Create Account</button>
                </div>
              </form>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }
      modal.style.display = 'flex';
    }

    handleCreateUserSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('new-user-name').value;
      const email = document.getElementById('new-user-email').value;
      const role = document.getElementById('new-user-role').value;
      const title = document.getElementById('new-user-title').value;
      const avatarEl = document.querySelector('input[name="new-user-avatar"]:checked');
      const avatar = avatarEl ? avatarEl.value : '👨‍💻';

      const newUser = window.LMSStorage.createUser({ name, email, role, avatar, title });
      document.getElementById('lms-create-user-modal').style.display = 'none';

      // Auto-switch to newly created user
      this.selectUser(newUser.id);
    }

    // --- Admin Management Center Modal ---
    openAdminModal() {
      if (!window.LMSStorage.isAdmin()) {
        alert('Access Denied: You must be signed in as an Admin to access the Admin Control Center.');
        return;
      }

      let modal = document.getElementById('lms-admin-modal');
      if (!modal) {
        modal = this.createAdminModal();
      }
      this.refreshAdminModalContent();
      modal.style.display = 'flex';
    }

    createAdminModal() {
      const modal = document.createElement('div');
      modal.id = 'lms-admin-modal';
      modal.className = 'lms-modal-backdrop';
      modal.innerHTML = `
        <div class="lms-modal-content lms-modal-lg">
          <div class="lms-modal-header" style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFF; border-radius: 12px 12px 0 0;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 24px;">🛡️</span>
              <div>
                <h3 style="margin: 0; font-size: 17px; font-weight: 700; color: #FFF;">Super Admin Control Center</h3>
                <p style="margin: 0; font-size: 12px; color: #C7D2FE;">Manage learners, inspect submitted code solutions, and track academy analytics</p>
              </div>
            </div>
            <button class="lms-modal-close" style="color: #FFF;" onclick="document.getElementById('lms-admin-modal').style.display='none'">&times;</button>
          </div>
          <div class="lms-modal-body" id="admin-modal-body"></div>
          <div class="lms-modal-footer">
            <button class="btn-secondary" onclick="window.LMSAdmin.exportEntirePlatformData()">💾 Export Full Platform Backup (JSON)</button>
            <button class="btn-primary" onclick="document.getElementById('lms-admin-modal').style.display='none'">Close Admin Center</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      return modal;
    }

    refreshAdminModalContent() {
      const body = document.getElementById('admin-modal-body');
      if (!body) return;

      const analytics = window.LMSStorage.getPlatformAnalytics();
      const current = window.LMSStorage.getCurrentUser();

      body.innerHTML = `
        <!-- Top Metrics Cards -->
        <div class="admin-metrics-grid">
          <div class="metric-card">
            <span class="metric-label">Total Registered Accounts</span>
            <span class="metric-value">${analytics.totalUsers}</span>
            <span class="metric-sub">${analytics.studentCount} Students • ${analytics.adminCount} Admins</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Total Challenges Solved</span>
            <span class="metric-value">${analytics.userStats.reduce((sum, u) => sum + u.totalSolved, 0)}</span>
            <span class="metric-sub">Across All Tracks</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Avg Completion Rate</span>
            <span class="metric-value">${analytics.totalUsers ? Math.round((analytics.userStats.reduce((sum, u) => sum + u.totalSolved, 0) / (analytics.totalUsers * 350)) * 100) : 0}%</span>
            <span class="metric-sub">Across 350 academy units</span>
          </div>
        </div>

        <!-- User Management Table -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 0 10px 0;">
          <h4 style="margin: 0; font-size: 14px; font-weight: 700; color: #1E293B;">Registered Learners &amp; Administrators</h4>
          <button class="btn-secondary" style="font-size: 12px; padding: 5px 12px;" onclick="window.LMSAdmin.openCreateUserForm()">+ Add New User</button>
        </div>

        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Learner</th>
                <th>Role</th>
                <th>Solved Tasks</th>
                <th>Goal ETA</th>
                <th>Submissions</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${analytics.userStats.map(stat => {
                const u = stat.user;
                const isCurrent = u.id === current.id;
                return `
                  <tr>
                    <td>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 20px;">${u.avatar}</span>
                        <div>
                          <div style="font-weight: 700; color: #1E293B;">${u.name} ${isCurrent ? '<span style="font-size: 10px; color: #10B981;">(You)</span>' : ''}</div>
                          <div style="font-size: 11px; color: #64748B;">${u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="user-role-badge ${u.role === 'ADMIN' ? 'role-admin' : 'role-student'}">${u.role}</span>
                    </td>
                    <td><strong style="color: #4F46E5;">${stat.totalSolved}</strong></td>
                    <td><span style="color: #059669; font-weight: 600;">📅 ${(window.LMSStorage.getUserGoalETA ? window.LMSStorage.getUserGoalETA(u.id, 350).etaDateStr : '—')}</span></td>
                    <td>
                      <button class="btn-inspect-code" onclick="window.LMSAdmin.inspectUserSubmissions('${u.id}')" title="Inspect user submissions">
                        🔍 View Logs (${stat.submissionsCount})
                      </button>
                    </td>
                    <td>
                      <div style="display: flex; gap: 6px;">
                        ${!isCurrent ? `
                          <button class="action-icon-btn" onclick="window.LMSAdmin.selectUser('${u.id}')" title="Switch to user">
                            🔄
                          </button>
                        ` : ''}
                        <button class="action-icon-btn" onclick="window.LMSAdmin.exportSingleUserData('${u.id}')" title="Export User Data JSON">
                          📥
                        </button>
                        <button class="action-icon-btn" onclick="window.LMSAdmin.confirmResetUserProgress('${u.id}', '${u.name}')" title="Reset Progress">
                          ⚠️
                        </button>
                        ${u.id !== 'user_admin_varun' ? `
                          <button class="action-icon-btn btn-danger" onclick="window.LMSAdmin.confirmDeleteUser('${u.id}', '${u.name}')" title="Delete User">
                            🗑️
                          </button>
                        ` : ''}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    // --- Submissions Inspection Modal ---
    inspectUserSubmissions(userId) {
      const users = window.LMSStorage.getAllUsers();
      const user = users.find(u => u.id === userId);
      if (!user) return;

      const submissions = window.LMSStorage.getUserSubmissions(userId);

      let modal = document.getElementById('lms-inspect-submissions-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lms-inspect-submissions-modal';
        modal.className = 'lms-modal-backdrop';
        modal.innerHTML = `
          <div class="lms-modal-content lms-modal-lg">
            <div class="lms-modal-header">
              <h3 id="inspect-submissions-title" style="margin: 0; font-size: 16px; font-weight: 700; color: #1E293B;">Code Submission History</h3>
              <button class="lms-modal-close" onclick="document.getElementById('lms-inspect-submissions-modal').style.display='none'">&times;</button>
            </div>
            <div class="lms-modal-body" id="inspect-submissions-body"></div>
            <div class="lms-modal-footer">
              <button class="btn-primary" onclick="document.getElementById('lms-inspect-submissions-modal').style.display='none'">Close</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      document.getElementById('inspect-submissions-title').innerText = `Code Submissions: ${user.name} (${user.role})`;
      const body = document.getElementById('inspect-submissions-body');

      if (!submissions || submissions.length === 0) {
        body.innerHTML = `
          <div style="text-align: center; padding: 40px; color: #64748B;">
            <span style="font-size: 32px; display: block; margin-bottom: 8px;">📂</span>
            <p>No code submissions logged for ${user.name} yet.</p>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div class="submissions-list">
            ${submissions.map((sub, index) => `
              <div class="submission-card ${sub.passed ? 'sub-pass' : 'sub-fail'}">
                <div class="sub-header">
                  <div>
                    <span class="sub-badge ${sub.passed ? 'badge-pass' : 'badge-fail'}">
                      ${sub.passed ? 'PASSED 100%' : 'FAILED'}
                    </span>
                    <strong style="margin-left: 8px; color: #1E293B;">Challenge: ${sub.challengeId}</strong>
                    <span style="color: #64748B; font-size: 11px; margin-left: 8px;">(${sub.trackId || 'General'})</span>
                  </div>
                  <div style="font-size: 11.5px; color: #64748B;">
                    ${new Date(sub.timestamp).toLocaleString()} • ${sub.passedTests}/${sub.totalTests} Tests
                  </div>
                </div>
                <div class="sub-code-wrapper">
                  <pre class="sub-code"><code>${this.escapeHtml(sub.code || '// Empty submission')}</code></pre>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }

      modal.style.display = 'flex';
    }

    confirmResetUserProgress(userId, userName) {
      if (confirm(`Are you sure you want to reset all solved tasks and progress for ${userName}? This cannot be undone.`)) {
        window.LMSStorage.resetUserProgress(userId);
        this.refreshAdminModalContent();
        alert(`Progress for ${userName} has been reset.`);
      }
    }

    confirmDeleteUser(userId, userName) {
      if (confirm(`Are you sure you want to completely delete ${userName}'s account? All isolated code and progress will be purged.`)) {
        try {
          window.LMSStorage.deleteUser(userId);
          this.refreshAdminModalContent();
          this.refreshUserSwitchModalContent();
          alert(`Account for ${userName} removed.`);
        } catch (e) {
          alert(e.message);
        }
      }
    }

    exportSingleUserData(userId) {
      const dump = window.LMSStorage.exportUserData(userId);
      if (!dump) return;
      this.triggerDownload(`techmatrix-user-${userId}-backup.json`, dump);
    }

    exportEntirePlatformData() {
      const users = window.LMSStorage.getAllUsers();
      const allData = {
        platform: 'Techmatrix Full-Stack Academy',
        exportedAt: new Date().toISOString(),
        analytics: window.LMSStorage.getPlatformAnalytics(),
        usersData: users.map(u => JSON.parse(window.LMSStorage.exportUserData(u.id)))
      };
      this.triggerDownload(`techmatrix-full-academy-backup-${new Date().toISOString().split('T')[0]}.json`, JSON.stringify(allData, null, 2));
    }

    triggerDownload(filename, text) {
      const element = document.createElement('a');
      element.setAttribute('href', 'data:application/json;charset=utf-8,' + encodeURIComponent(text));
      element.setAttribute('download', filename);
      element.style.display = 'none';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }

    escapeHtml(str) {
      return (str || '').replace(/[&<>"']/g, function(m) {
        return ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        })[m];
      });
    }
  }

  // Export singleton to global scope
  window.LMSAdmin = new LMSAdminConsole();
})(window);
