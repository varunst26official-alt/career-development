/**
 * Techmatrix Academy - Admin Management Console, Sign-In & Account UI
 */
(function(window) {
  'use strict';

  class LMSAdminConsole {
    constructor() {
      this.activeAdminTab = 'users';
      this.inspectedUserId = null;
    }

    // --- Header User Pill ---
    renderUserSwitcherPill(containerId) {
      const container = document.getElementById(containerId);
      if (!container) return;

      const currentUser = window.LMSStorage.getCurrentUser();
      if (!currentUser) {
        container.innerHTML = `
          <button class="btn-admin-panel" onclick="window.LMSAdmin.openLoginModal()">
            🔐 Sign In
          </button>
        `;
        return;
      }

      const isAdmin = currentUser.role === 'ADMIN';
      container.innerHTML = `
        <div class="user-pill" onclick="window.LMSAdmin.openUserModal()" title="Account & Password Settings">
          <span class="user-avatar">${currentUser.avatar || '👨‍💻'}</span>
          <div class="user-meta">
            <span class="user-name">${this.escapeHtml(currentUser.name)}</span>
            <span class="user-role-badge ${isAdmin ? 'role-admin' : 'role-student'}">${currentUser.role}</span>
          </div>
          <span class="dropdown-chevron">▾</span>
        </div>
        ${isAdmin ? `
          <button class="btn-admin-panel" onclick="window.LMSAdmin.openAdminDashboard()" title="Open Admin Center">
            🛡️ Admin Center
          </button>
        ` : ''}
      `;
    }

    // --- Sign-In Modal ---
    openLoginModal() {
      let modal = document.getElementById('lms-login-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lms-login-modal';
        modal.className = 'lms-modal-backdrop';
        modal.style.zIndex = '10050';
        modal.innerHTML = `
          <div class="lms-modal-content" style="max-width: 440px;">
            <div class="lms-modal-header">
              <div>
                <h3 style="margin: 0; font-size: 17px; color: #0F172A;">🔐 Sign In to Techmatrix</h3>
                <p style="margin: 2px 0 0 0; font-size: 12px; color: #64748B;">Your progress, code drafts &amp; Goal ETA sync to the cloud</p>
              </div>
            </div>
            <div class="lms-modal-body">
              <form id="lms-login-form" onsubmit="window.LMSAdmin.handleLoginSubmit(event)">
                <div id="login-error-banner" style="display: none; background: #FEE2E2; border: 1px solid #FCA5A5; color: #B91C1C; font-size: 12px; font-weight: 600; padding: 9px 12px; border-radius: 8px; margin-bottom: 12px;"></div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input type="email" id="login-email" required placeholder="e.g., varun.st@techmatrix.io" class="form-input" autocomplete="email" />
                </div>
                <div class="form-group">
                  <label>Password</label>
                  <input type="password" id="login-password" required placeholder="Enter your password" class="form-input" autocomplete="current-password" />
                </div>
                <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px 12px; font-size: 11.5px; color: #475569; margin-bottom: 14px;">
                  <strong>New teammate?</strong> Ask your Admin to create your account in <strong>Admin Center</strong>.<br>
                  <span style="color: #64748B;">Default Admin: <code>varun.st@techmatrix.io</code> / <code>Admin@123</code></span>
                </div>
                <button type="submit" id="btn-login-submit" class="btn-primary" style="width: 100%; padding: 10px;">
                  Sign In to Techmatrix →
                </button>
              </form>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }
      const errBanner = document.getElementById('login-error-banner');
      if (errBanner) errBanner.style.display = 'none';
      modal.style.display = 'flex';
    }

    async handleLoginSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const errBanner = document.getElementById('login-error-banner');
      const btn = document.getElementById('btn-login-submit');

      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Signing in...';
      }
      if (errBanner) errBanner.style.display = 'none';

      try {
        await window.LMSStorage.login(email, password);
        const modal = document.getElementById('lms-login-modal');
        if (modal) modal.style.display = 'none';
        if (window.LMSCore) {
          window.LMSCore.reloadActiveUserProfile();
        }
      } catch (err) {
        if (errBanner) {
          errBanner.textContent = err.message || 'Sign-in failed.';
          errBanner.style.display = 'block';
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Sign In to Techmatrix →';
        }
      }
    }

    // --- Account & Session Modal ---
    openUserModal() {
      const currentUser = window.LMSStorage.getCurrentUser();
      if (!currentUser) {
        this.openLoginModal();
        return;
      }

      let modal = document.getElementById('lms-user-switch-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lms-user-switch-modal';
        modal.className = 'lms-modal-backdrop';
        modal.innerHTML = `
          <div class="lms-modal-content" style="max-width: 500px;">
            <div class="lms-modal-header">
              <div>
                <h3 style="margin: 0; font-size: 16px;">👤 Account &amp; Session</h3>
                <p style="margin: 2px 0 0 0; font-size: 12px; color: #64748B;">Manage your password or sign out</p>
              </div>
              <button class="lms-modal-close" onclick="document.getElementById('lms-user-switch-modal').style.display='none'">&times;</button>
            </div>
            <div class="lms-modal-body" id="user-modal-body"></div>
            <div class="lms-modal-footer">
              <button class="btn-secondary" style="color: #B91C1C; border-color: #FCA5A5;" onclick="window.LMSAdmin.handleLogout()">🚪 Sign Out</button>
              <button class="btn-primary" onclick="document.getElementById('lms-user-switch-modal').style.display='none'">Close</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      const body = document.getElementById('user-modal-body');
      const totalSolved = window.LMSStorage.getUserTotalSolved(currentUser.id);
      const eta = window.LMSStorage.getUserGoalETA(currentUser.id, 350);

      body.innerHTML = `
        <div class="user-roster-item active-user-item" style="margin-bottom: 16px;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 26px;">${currentUser.avatar || '👨‍💻'}</span>
            <div>
              <div style="font-weight: 800; color: #0F172A; font-size: 14px;">
                ${this.escapeHtml(currentUser.name)}
                <span class="user-role-badge ${currentUser.role === 'ADMIN' ? 'role-admin' : 'role-student'}" style="margin-left: 6px;">${currentUser.role}</span>
              </div>
              <div style="font-size: 11.5px; color: #64748B;">${this.escapeHtml(currentUser.email)}</div>
              <div style="font-size: 11px; color: #059669; font-weight: 700; margin-top: 3px;">
                🎯 ${totalSolved}/350 Units Solved • 📅 ETA: ${eta.etaDateStr}
              </div>
            </div>
          </div>
        </div>

        <form onsubmit="window.LMSAdmin.handleChangePassword(event)" style="border-top: 1px solid #E2E8F0; padding-top: 14px;">
          <h4 style="margin: 0 0 10px 0; font-size: 13px; color: #0F172A;">🔑 Change Password</h4>
          <div id="chg-pwd-msg" style="display: none; font-size: 12px; font-weight: 600; padding: 8px 10px; border-radius: 8px; margin-bottom: 10px;"></div>
          <div class="form-group">
            <label>Current Password</label>
            <input type="password" id="chg-cur-pwd" required class="form-input" />
          </div>
          <div class="form-group">
            <label>New Password (min 6 chars)</label>
            <input type="password" id="chg-new-pwd" required minlength="6" class="form-input" />
          </div>
          <button type="submit" class="btn-secondary">Update Password</button>
        </form>
      `;

      modal.style.display = 'flex';
    }

    async handleChangePassword(e) {
      e.preventDefault();
      const cur = document.getElementById('chg-cur-pwd').value;
      const next = document.getElementById('chg-new-pwd').value;
      const msgEl = document.getElementById('chg-pwd-msg');
      try {
        await window.LMSStorage.changePassword(cur, next);
        msgEl.style.display = 'block';
        msgEl.style.background = '#DCFCE7';
        msgEl.style.color = '#15803D';
        msgEl.textContent = '✓ Password updated successfully!';
        document.getElementById('chg-cur-pwd').value = '';
        document.getElementById('chg-new-pwd').value = '';
      } catch (err) {
        msgEl.style.display = 'block';
        msgEl.style.background = '#FEE2E2';
        msgEl.style.color = '#B91C1C';
        msgEl.textContent = err.message || 'Failed to update password.';
      }
    }

    async handleLogout() {
      await window.LMSStorage.logout();
      const userModal = document.getElementById('lms-user-switch-modal');
      if (userModal) userModal.style.display = 'none';
      const adminModal = document.getElementById('lms-admin-modal');
      if (adminModal) adminModal.style.display = 'none';
      if (window.LMSCore) {
        window.LMSCore.reloadActiveUserProfile();
      }
      this.openLoginModal();
    }

    // --- Create New Learner Account Modal (Admin Only) ---
    openCreateUserForm() {
      if (!window.LMSStorage.isCurrentUserAdmin()) {
        alert('Only Administrators can create new learner accounts.');
        return;
      }

      let modal = document.getElementById('lms-create-user-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lms-create-user-modal';
        modal.className = 'lms-modal-backdrop';
        modal.style.zIndex = '10020';
        modal.innerHTML = `
          <div class="lms-modal-content" style="max-width: 500px;">
            <div class="lms-modal-header">
              <h3 style="margin: 0; font-size: 16px;">➕ Create New Learner Account</h3>
              <button class="lms-modal-close" onclick="document.getElementById('lms-create-user-modal').style.display='none'">&times;</button>
            </div>
            <div class="lms-modal-body">
              <form id="create-user-form" onsubmit="window.LMSAdmin.handleCreateUserSubmit(event)">
                <div id="create-user-error" style="display: none; background: #FEE2E2; color: #B91C1C; font-size: 12px; font-weight: 600; padding: 8px 10px; border-radius: 8px; margin-bottom: 10px;"></div>
                <div class="form-group">
                  <label>Full Name</label>
                  <input type="text" id="new-user-name" required placeholder="e.g., Priya Sharma" class="form-input" />
                </div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input type="email" id="new-user-email" required placeholder="e.g., priya@techmatrix.io" class="form-input" />
                </div>
                <div class="form-group">
                  <label>Initial Password (min 6 characters)</label>
                  <input type="password" id="new-user-password" required minlength="6" placeholder="Set initial password for teammate" class="form-input" />
                </div>
                <div class="form-group">
                  <label>Role</label>
                  <select id="new-user-role" class="form-input">
                    <option value="STUDENT">Student / Learner</option>
                    <option value="ADMIN">Administrator (Can Manage Accounts)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Select Avatar</label>
                  <div class="avatar-picker">
                    ${['👨‍💻', '👩‍💻', '🧑‍🚀', '🧙‍♂️', '🦊', '🚀', '⚡', '🛡️'].map((av, idx) => `
                      <label class="avatar-option">
                        <input type="radio" name="new-user-avatar" value="${av}" ${idx === 0 ? 'checked' : ''} />
                        <span class="avatar-icon">${av}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
                <div class="lms-modal-footer" style="padding: 12px 0 0 0; border: none; background: transparent;">
                  <button type="button" class="btn-secondary" onclick="document.getElementById('lms-create-user-modal').style.display='none'">Cancel</button>
                  <button type="submit" id="btn-create-user-submit" class="btn-primary">Create Account</button>
                </div>
              </form>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      const errEl = document.getElementById('create-user-error');
      if (errEl) errEl.style.display = 'none';
      const form = document.getElementById('create-user-form');
      if (form) form.reset();
      modal.style.display = 'flex';
    }

    async handleCreateUserSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('new-user-name').value.trim();
      const email = document.getElementById('new-user-email').value.trim();
      const password = document.getElementById('new-user-password').value;
      const role = document.getElementById('new-user-role').value;
      const avatarEl = document.querySelector('input[name="new-user-avatar"]:checked');
      const avatar = avatarEl ? avatarEl.value : '👨‍💻';
      const errEl = document.getElementById('create-user-error');
      const btn = document.getElementById('btn-create-user-submit');

      if (!name || !email || password.length < 6) return;

      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Creating...';
      }
      if (errEl) errEl.style.display = 'none';

      try {
        await window.LMSStorage.createUser({ name, email, role, avatar, password });
        document.getElementById('lms-create-user-modal').style.display = 'none';
        await this.refreshAdminModalContent();
      } catch (err) {
        if (errEl) {
          errEl.textContent = err.message || 'Failed to create user.';
          errEl.style.display = 'block';
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Create Account';
        }
      }
    }

    // --- Admin Center Dashboard ---
    async openAdminDashboard() {
      if (!window.LMSStorage.isCurrentUserAdmin()) {
        alert('Access Denied: Admin privileges required.');
        return;
      }

      let modal = document.getElementById('lms-admin-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lms-admin-modal';
        modal.className = 'lms-modal-backdrop';
        modal.innerHTML = `
          <div class="lms-modal-content lms-modal-lg">
            <div class="lms-modal-header">
              <div>
                <h2 style="margin: 0; font-size: 18px;">🛡️ Techmatrix Admin Center</h2>
                <p style="margin: 2px 0 0 0; font-size: 12px; color: #64748B;">Manage teammate accounts, passwords, progress &amp; code submissions</p>
              </div>
              <button class="lms-modal-close" onclick="document.getElementById('lms-admin-modal').style.display='none'">&times;</button>
            </div>
            <div class="lms-modal-body" id="admin-modal-body">
              <div style="padding: 24px; text-align: center; color: #64748B;">Loading team analytics...</div>
            </div>
            <div class="lms-modal-footer">
              <button class="btn-primary" onclick="document.getElementById('lms-admin-modal').style.display='none'">Close Admin Center</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      this.inspectedUserId = null;
      modal.style.display = 'flex';
      await this.refreshAdminModalContent();
    }

    async refreshAdminModalContent() {
      const body = document.getElementById('admin-modal-body');
      if (!body) return;

      let analytics;
      try {
        analytics = await window.LMSStorage.fetchAdminAnalytics();
      } catch (err) {
        body.innerHTML = `<div style="padding: 20px; color: #B91C1C;">Error loading admin data: ${this.escapeHtml(err.message)}</div>`;
        return;
      }

      const currentUser = window.LMSStorage.getCurrentUser();

      if (this.inspectedUserId) {
        const stat = analytics.userStats.find(s => s.user.id === this.inspectedUserId);
        if (!stat) {
          this.inspectedUserId = null;
          return this.refreshAdminModalContent();
        }
        const subs = stat.submissions || [];
        body.innerHTML = `
          <div style="margin-bottom: 16px;">
            <button class="btn-secondary" onclick="window.LMSAdmin.exitUserInspection()">← Back to All Users</button>
          </div>
          <div class="inspector-header" style="display: flex; align-items: center; gap: 14px; background: #F8FAFC; padding: 14px; border-radius: 10px; border: 1px solid #E2E8F0; margin-bottom: 16px;">
            <span style="font-size: 32px;">${stat.user.avatar}</span>
            <div>
              <h3 style="margin: 0; font-size: 16px;">${this.escapeHtml(stat.user.name)} (${this.escapeHtml(stat.user.email)})</h3>
              <span style="font-size: 12px; color: #64748B;">Solved: ${stat.totalSolved}/350 • Submissions: ${subs.length}</span>
            </div>
          </div>
          <h4 style="margin-bottom: 10px; font-size: 14px;">Recent Code Submissions</h4>
          ${subs.length === 0 ? '<p style="color: #64748B; font-size: 13px;">No code submissions recorded yet.</p>' : `
            <div class="submissions-list">
              ${subs.map(s => `
                <div class="submission-card ${s.passed ? 'sub-pass' : 'sub-fail'}">
                  <div class="sub-header">
                    <div>
                      <strong>${this.escapeHtml(s.trackId)}</strong> / <code>${this.escapeHtml(s.challengeId)}</code>
                      <span class="sub-badge ${s.passed ? 'badge-pass' : 'badge-fail'}">${s.passed ? 'PASSED' : 'FAILED'} (${s.passedTests}/${s.totalTests})</span>
                    </div>
                    <span style="font-size: 11px; color: #64748B;">${new Date(s.timestamp).toLocaleString()}</span>
                  </div>
                  <div class="sub-code-wrapper">
                    <pre class="sub-code">${this.escapeHtml(s.code)}</pre>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        `;
        return;
      }

      const avgCompletion = analytics.totalUsers
        ? Math.round((analytics.userStats.reduce((sum, u) => sum + u.totalSolved, 0) / (analytics.totalUsers * 350)) * 100)
        : 0;

      body.innerHTML = `
        <div class="admin-metrics-grid">
          <div class="metric-card">
            <span class="metric-label">Total Accounts</span>
            <span class="metric-value">${analytics.totalUsers}</span>
            <span class="metric-sub">${analytics.adminCount} Admin · ${analytics.studentCount} Learners</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Total Challenges Solved</span>
            <span class="metric-value">${analytics.userStats.reduce((sum, u) => sum + u.totalSolved, 0)}</span>
            <span class="metric-sub">Across All 7 Tracks</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Avg Completion Rate</span>
            <span class="metric-value">${avgCompletion}%</span>
            <span class="metric-sub">Across 350 academy units</span>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 0 10px 0;">
          <h4 style="margin: 0; font-size: 14px; font-weight: 700; color: #1E293B;">Registered Learners &amp; Administrators</h4>
          <button class="btn-primary" style="font-size: 12px; padding: 6px 14px;" onclick="window.LMSAdmin.openCreateUserForm()">+ Add New User</button>
        </div>

        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Learner</th>
                <th>Role</th>
                <th>Solved</th>
                <th>Goal ETA</th>
                <th>Submissions</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${analytics.userStats.map(stat => {
                const u = stat.user;
                const isSelf = currentUser && u.id === currentUser.id;
                const eta = window.LMSStorage.getUserGoalETA(u.id, 350);
                return `
                  <tr>
                    <td>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 18px;">${u.avatar}</span>
                        <div>
                          <div style="font-weight: 600; color: #1E293B;">${this.escapeHtml(u.name)} ${isSelf ? '<small style="color: #059669;">(You)</small>' : ''}</div>
                          <div style="font-size: 11px; color: #64748B;">${this.escapeHtml(u.email)}</div>
                        </div>
                      </div>
                    </td>
                    <td><span class="user-role-badge ${u.role === 'ADMIN' ? 'role-admin' : 'role-student'}">${u.role}</span></td>
                    <td><strong>${stat.totalSolved}</strong> / 350</td>
                    <td><span style="color: #059669; font-weight: 600;">📅 ${eta.etaDateStr}</span></td>
                    <td>
                      <button class="btn-inspect-code" onclick="window.LMSAdmin.inspectUser('${u.id}')">
                        🔍 Inspect (${stat.submissionsCount})
                      </button>
                    </td>
                    <td>
                      <div style="display: flex; gap: 6px;">
                        <button class="action-icon-btn" onclick="window.LMSAdmin.promptResetPassword('${u.id}', '${this.escapeHtml(u.name)}')" title="Reset User Password">🔑</button>
                        <button class="action-icon-btn" onclick="window.LMSAdmin.exportSingleUserData('${u.id}')" title="Export User JSON">⬇️</button>
                        <button class="action-icon-btn" onclick="window.LMSAdmin.confirmResetProgress('${u.id}', '${this.escapeHtml(u.name)}')" title="Reset User Progress">🔄</button>
                        ${!isSelf ? `<button class="action-icon-btn btn-danger" onclick="window.LMSAdmin.confirmDeleteUser('${u.id}', '${this.escapeHtml(u.name)}')" title="Delete User">🗑️</button>` : ''}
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

    inspectUser(userId) {
      this.inspectedUserId = userId;
      this.refreshAdminModalContent();
    }

    exitUserInspection() {
      this.inspectedUserId = null;
      this.refreshAdminModalContent();
    }

    async promptResetPassword(userId, userName) {
      const nextPwd = prompt(`Enter a new password for ${userName} (min 6 characters):`);
      if (!nextPwd) return;
      if (nextPwd.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
      }
      await window.LMSStorage.resetUserPassword(userId, nextPwd);
      alert(`Password updated for ${userName}.`);
    }

    async confirmResetProgress(userId, userName) {
      if (confirm(`Are you sure you want to reset all solved tasks and progress for ${userName}?`)) {
        await window.LMSStorage.resetUserProgress(userId);
        await this.refreshAdminModalContent();
        if (window.LMSCore && window.LMSStorage.getCurrentUser()?.id === userId) {
          window.LMSCore.reloadActiveUserProfile();
        }
      }
    }

    async confirmDeleteUser(userId, userName) {
      if (confirm(`Permanently delete account "${userName}"?`)) {
        await window.LMSStorage.deleteUser(userId);
        await this.refreshAdminModalContent();
      }
    }

    exportSingleUserData(userId) {
      const dump = window.LMSStorage.exportUserData(userId);
      if (!dump) return;
      this.triggerDownload(`techmatrix-user-${userId}-backup.json`, dump);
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
      return String(str || '').replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      })[m]);
    }
  }

  window.LMSAdmin = new LMSAdminConsole();
})(window);
