/**
 * Dataford Academy - Core LMS & Execution Engine
 * Manages dynamic track loading, syllabus rendering, code execution sandbox, and evaluation.
 */
(function(window) {
  'use strict';

  // Global registry of tech tracks
  window.TRACKS_REGISTRY = {
    'track-react': {
      id: 'track-react',
      name: 'React Frontend & UI Architecture',
      icon: '⚛️',
      file: 'data/track-react.js',
      description: 'Fiber tree, Reconciliation, Hooks memory model, 100k Virtualization, Concurrent Mode'
    },
    'track-node': {
      id: 'track-node',
      name: 'Node.js Runtime Internals',
      icon: '🟢',
      file: 'data/track-node.js',
      description: 'V8 Call Stack, Libuv Event Loop phases, Stream backpressure, Worker threads, Memory dumps'
    },
    'track-api': {
      id: 'track-api',
      name: 'API, Backend & Next.js 15 Full-Stack',
      icon: '🌐',
      file: 'data/track-api.js',
      description: 'REST, GraphQL, Next.js 15 RSC & Server Actions, WebSockets, Idempotency, Rate Limiting'
    },
    'track-storage': {
      id: 'track-storage',
      name: 'Data Storage, Relational Modeling & Caching',
      icon: '🗄️',
      file: 'data/track-storage.js',
      description: 'PostgreSQL, Prisma ORM, B-Tree Indexes, ACID Row Locks, Redis Caching, GDPR Compliance'
    },
    'track-security': {
      id: 'track-security',
      name: 'Security, Authentication & Enterprise Defense',
      icon: '🛡️',
      file: 'data/track-security.js',
      description: 'Stateless JWT, OAuth 2.0 PKCE, Enterprise RBAC/ABAC, OWASP XSS/CSRF, CSP Headers'
    },
    'track-mendix': {
      id: 'track-mendix',
      name: 'Advanced Mendix & Decoupled Architecture',
      icon: '🏛️',
      file: 'data/track-mendix.js',
      description: 'Java Actions, Headless OData v4, React 18 Pluggable Widgets, Microflow Decomposition'
    }
  };

  // Holds loaded track data structures
  window.TRACK_DATA = window.TRACK_DATA || {};

  class LMSCoreEngine {
    constructor() {
      this.activeTrackId = localStorage.getItem('lms_active_track_id') || 'track-react';
      this.activeChallengeIndex = 0;
      this.consoleLogs = [];
      this.lastTestResults = [];
    }

    init() {
      this.initTrackSelector();
      this.loadTrack(this.activeTrackId);
      this.setupEditorKeybindings();
    }

    reloadActiveUserProfile() {
      if (window.LMSAdmin) {
        window.LMSAdmin.renderUserSwitcherPill('user-switcher-container');
      }
      this.updateTrackProgressBadges();
      this.loadChallenge(this.activeChallengeIndex, false);
      this.renderSyllabus();
    }

    initTrackSelector() {
      const selectEl = document.getElementById('track-selector');
      if (!selectEl) return;

      selectEl.innerHTML = Object.values(window.TRACKS_REGISTRY).map(t => `
        <option value="${t.id}" ${t.id === this.activeTrackId ? 'selected' : ''}>
          ${t.icon} ${t.name}
        </option>
      `).join('');

      selectEl.addEventListener('change', (e) => {
        this.switchTrack(e.target.value);
      });
    }

    switchTrack(trackId) {
      this.activeTrackId = trackId;
      localStorage.setItem('lms_active_track_id', trackId);
      this.activeChallengeIndex = 0;
      this.exitCodingMode();
      this.loadTrack(trackId);
    }

    loadTrack(trackId) {
      const trackMeta = window.TRACKS_REGISTRY[trackId];
      if (!trackMeta) return;

      if (window.TRACK_DATA[trackId]) {
        this.onTrackLoaded(trackId);
      } else {
        // Dynamic script loading
        const script = document.createElement('script');
        script.src = trackMeta.file;
        script.onload = () => {
          this.onTrackLoaded(trackId);
        };
        script.onerror = () => {
          console.error(`Failed to load track data file: ${trackMeta.file}`);
          alert(`Error loading ${trackMeta.name}. Please ensure ${trackMeta.file} is present.`);
        };
        document.head.appendChild(script);
      }
    }

    onTrackLoaded(trackId) {
      const data = window.TRACK_DATA[trackId];
      if (!data) return;

      document.getElementById('track-title-display').innerText = data.title;
      document.getElementById('track-subtitle-display').innerText = data.description || '';

      this.renderSyllabus();
      this.updateTrackProgressBadges();
      this.loadChallenge(0, false);
      if (window.LMSAdmin) {
        window.LMSAdmin.renderUserSwitcherPill('user-switcher-container');
      }
    }

    getActiveTrack() {
      return window.TRACK_DATA[this.activeTrackId];
    }

    getActiveChallenge() {
      const track = this.getActiveTrack();
      return track && track.challenges ? track.challenges[this.activeChallengeIndex] : null;
    }

    renderSyllabus() {
      const listEl = document.getElementById('syllabus-list');
      if (!listEl) return;

      const track = this.getActiveTrack();
      if (!track || !track.challenges) {
        listEl.innerHTML = '<div style="padding: 16px; color: #94A3B8;">Loading challenges...</div>';
        return;
      }

      const currentUser = window.LMSStorage.getCurrentUser();
      const userProgress = window.LMSStorage.getUserProgress(currentUser.id, this.activeTrackId);
      const solvedSet = new Set(userProgress.solvedIds || []);

      let html = '';
      let currentTier = null;

      track.challenges.forEach((ch, index) => {
        if (ch.tier !== currentTier) {
          currentTier = ch.tier;
          html += `
            <div class="syllabus-tier-header">
              <span>${ch.tier || 'Core Tasks'}</span>
            </div>
          `;
        }

        const isSolved = solvedSet.has(ch.id);
        const isActive = index === this.activeChallengeIndex;

        html += `
          <div class="syllabus-item ${isActive ? 'active' : ''} ${isSolved ? 'solved' : ''}" onclick="window.LMSCore.loadChallenge(${index}, true)">
            <span class="status-icon">${isSolved ? '✓' : (isActive ? '▶' : '○')}</span>
            <span class="challenge-title">${index + 1}. ${ch.title}</span>
            <span class="challenge-diff diff-${(ch.difficulty || 'easy').toLowerCase()}">${ch.difficulty || 'Easy'}</span>
          </div>
        `;
      });

      listEl.innerHTML = html;
    }

    enterCodingMode() {
      const container = document.querySelector('#view-arena .arena-container');
      if (container) container.classList.add('arena-mode-coding');
    }

    exitCodingMode() {
      if (typeof window.toggleFocusMode === 'function' && document.body.classList.contains('focus-mode-active')) {
        window.toggleFocusMode(false);
      }
      const container = document.querySelector('#view-arena .arena-container');
      if (container) container.classList.remove('arena-mode-coding');
    }

    loadChallenge(index, openWorkspace = true) {
      const track = this.getActiveTrack();
      if (!track || !track.challenges || !track.challenges[index]) return;

      if (openWorkspace) {
        this.enterCodingMode();
      }

      this.activeChallengeIndex = index;
      const ch = track.challenges[index];
      const currentUser = window.LMSStorage.getCurrentUser();

      // Update Navigation Stepper State
      const prevBtn = document.getElementById('btn-prev-challenge');
      const nextBtn = document.getElementById('btn-next-challenge');
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === track.challenges.length - 1;

      // Update Challenge Meta & Header
      document.getElementById('arena-challenge-index').innerText = `Unit ${index + 1} of ${track.challenges.length}`;
      document.getElementById('arena-challenge-title').innerText = ch.title;
      document.getElementById('arena-challenge-difficulty').innerText = ch.difficulty || 'Intermediate';
      document.getElementById('arena-challenge-difficulty').className = `pill-difficulty diff-${(ch.difficulty || 'easy').toLowerCase()}`;
      document.getElementById('arena-challenge-xp').innerText = `+${ch.xp || 100} XP`;

      // Render 1: Concept Masterclass (Theory & Deep Dive)
      const theoryEl = document.getElementById('arena-concept-theory');
      if (theoryEl) {
        theoryEl.innerHTML = ch.conceptExplanation || '<p>Masterclass theory loading...</p>';
      }

      // Render 2: Mendix Rosetta Stone Box
      const mendixBox = document.getElementById('arena-mendix-box');
      if (mendixBox) {
        if (ch.mendixRosetta) {
          mendixBox.style.display = 'block';
          document.getElementById('arena-mendix-title').innerText = ch.mendixRosetta.title || 'Mendix Architecture Equivalent';
          document.getElementById('arena-mendix-explanation').innerText = ch.mendixRosetta.explanation || '';
        } else {
          mendixBox.style.display = 'none';
        }
      }

      // Render 3: Real FAANG / GCC Interview Question Box
      const interviewBox = document.getElementById('arena-interview-box');
      if (interviewBox) {
        if (ch.interviewQuestion) {
          interviewBox.style.display = 'block';
          const iq = ch.interviewQuestion;
          document.getElementById('arena-interview-company').innerText = iq.targetFirms || 'FAANG / Top GCC Target';
          document.getElementById('arena-interview-title').innerText = iq.question;

          document.getElementById('arena-interview-expects').innerHTML = iq.whatInterviewerExpects || 'Demonstration of memory layout, edge case defense, and complexity trade-offs.';
          document.getElementById('arena-interview-trap').innerHTML = iq.trapToAvoid || 'Giving naive surface-level answers without explaining runtime execution.';
          document.getElementById('arena-interview-answer').innerHTML = iq.modelAnswer || 'Architectural breakdown from first principles.';
        } else {
          interviewBox.style.display = 'none';
        }
      }

      // Render 4: Coding Task Spec & Examples
      const specEl = document.getElementById('arena-task-spec');
      if (specEl) {
        specEl.innerHTML = ch.problemStatement || '';
      }

      // Render 5: Progressive Hints
      const hint1Body = document.getElementById('hint-1-body');
      const hint2Body = document.getElementById('hint-2-body');
      if (hint1Body) {
        hint1Body.innerHTML = ch.hints && ch.hints[0] ? ch.hints[0] : 'Break down the problem into individual logical invariants.';
        hint1Body.style.display = 'none';
        document.getElementById('hint-1-icon').innerText = '+';
      }
      if (hint2Body) {
        hint2Body.innerHTML = ch.hints && ch.hints[1] ? ch.hints[1] : 'Consider data types, edge conditions, and null/undefined values.';
        hint2Body.style.display = 'none';
        document.getElementById('hint-2-icon').innerText = '+';
      }

      // Render 6: Reference Solution (Hidden by default)
      const solBox = document.getElementById('arena-solution-box');
      if (solBox) solBox.style.display = 'none';
      const solCode = document.getElementById('arena-solution-code');
      if (solCode) solCode.innerText = ch.referenceSolution || '// Verified solution available upon request';

      // Restore User's Saved Code Draft or Clean Starter Skeleton
      const savedCode = window.LMSStorage.getUserCode(currentUser.id, ch.id);
      const editor = document.getElementById('codeEditor');
      if (editor) {
        editor.value = savedCode !== null ? savedCode : (ch.starterCode || '// Write your solution here\n');
      }

      // Reset Output Consoles
      this.resetConsoleViews();
      this.renderSyllabus();
    }

    prevChallenge() {
      if (this.activeChallengeIndex > 0) {
        this.loadChallenge(this.activeChallengeIndex - 1);
      }
    }

    nextChallenge() {
      const track = this.getActiveTrack();
      if (track && this.activeChallengeIndex < track.challenges.length - 1) {
        this.loadChallenge(this.activeChallengeIndex + 1);
      }
    }

    resetCurrentStarterCode() {
      const ch = this.getActiveChallenge();
      if (!ch) return;
      const currentUser = window.LMSStorage.getCurrentUser();
      window.LMSStorage.resetUserCode(currentUser.id, ch.id);
      const editor = document.getElementById('codeEditor');
      if (editor) {
        editor.value = ch.starterCode || '// Write your solution here\n';
      }
    }

    copySolutionToEditor() {
      const ch = this.getActiveChallenge();
      if (!ch || !ch.referenceSolution) return;
      const editor = document.getElementById('codeEditor');
      if (editor) {
        editor.value = ch.referenceSolution;
        const user = window.LMSStorage && window.LMSStorage.getCurrentUser();
        if (user) {
          window.LMSStorage.saveUserCode(user.id, ch.id, ch.referenceSolution);
        }
      }
    }

    openSolutionModal() {
      const ch = this.getActiveChallenge();
      if (!ch) return;
      const modal = document.getElementById('lms-solution-modal');
      const titleEl = document.getElementById('solution-modal-title');
      const metaEl = document.getElementById('solution-modal-meta');
      const codeEl = document.getElementById('solution-modal-code');

      if (titleEl) titleEl.textContent = ch.title || 'Verified Reference Solution';
      if (metaEl) {
        metaEl.textContent = `${ch.id ? ch.id.toUpperCase() : 'TASK'} • ${ch.difficulty || 'Standard'} • Function: ${ch.functionName || 'solution'}()`;
      }
      if (codeEl) {
        codeEl.textContent = ch.referenceSolution || '// Verified solution available upon request';
      }
      if (modal) {
        modal.style.display = 'flex';
      }
    }

    closeSolutionModal() {
      const modal = document.getElementById('lms-solution-modal');
      if (modal) {
        modal.style.display = 'none';
      }
    }

    toggleHint(hintId) {
      const body = document.getElementById(`${hintId}-body`);
      const icon = document.getElementById(`${hintId}-icon`);
      if (!body || !icon) return;
      const isVisible = body.style.display === 'block';
      body.style.display = isVisible ? 'none' : 'block';
      icon.innerText = isVisible ? '+' : '−';
    }

    toggleInterviewAcc(part) {
      const body = document.getElementById(`acc-${part}-body`);
      const icon = document.getElementById(`acc-${part}-icon`);
      if (!body || !icon) return;
      const isVisible = body.classList.contains('active');
      if (isVisible) {
        body.classList.remove('active');
        icon.innerText = '+';
      } else {
        body.classList.add('active');
        icon.innerText = '−';
      }
    }

    toggleReferenceSolution() {
      const box = document.getElementById('arena-solution-box');
      if (!box) return;
      box.style.display = box.style.display === 'block' ? 'none' : 'block';
    }

    setupEditorKeybindings() {
      const editor = document.getElementById('codeEditor');
      if (!editor) return;

      // Auto-save on input
      editor.addEventListener('input', () => {
        const ch = this.getActiveChallenge();
        if (ch) {
          const currentUser = window.LMSStorage.getCurrentUser();
          window.LMSStorage.saveUserCode(currentUser.id, ch.id, editor.value);
        }
      });

      // Tab indentation support
      editor.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 2;
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          this.executeCodeAndTest(false);
        }
      });
    }

    // --- Execution Sandbox & Test Runner ---
    executeCodeAndTest(runAll = true) {
      const ch = this.getActiveChallenge();
      const editor = document.getElementById('codeEditor');
      if (!ch || !editor) return;

      const userCode = editor.value;
      const currentUser = window.LMSStorage.getCurrentUser();

      // Save latest code
      window.LMSStorage.saveUserCode(currentUser.id, ch.id, userCode);

      this.consoleLogs = [];
      const testCases = runAll ? ch.tests : ch.tests.slice(0, 1);
      const results = [];
      let allPassed = true;

      // Intercept console.log
      const originalConsoleLog = console.log;
      const originalConsoleError = console.error;
      const logs = [];

      console.log = (...args) => {
        logs.push({ type: 'log', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') });
        originalConsoleLog.apply(console, args);
      };
      console.error = (...args) => {
        logs.push({ type: 'error', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') });
        originalConsoleError.apply(console, args);
      };

      try {
        // Evaluate user's code once
        const evaluatedFn = new Function(`
          ${userCode}
          if (typeof ${ch.functionName} !== 'undefined') {
            return ${ch.functionName};
          } else {
            throw new Error("Function '${ch.functionName}' is not defined. Ensure your function has the exact name specified.");
          }
        `)();

        // Run assertions
        testCases.forEach((t, index) => {
          const startTime = performance.now();
          let passed = false;
          let actual = null;
          let error = null;

          try {
            // Deep clone input args to prevent test mutations
            const clonedArgs = JSON.parse(JSON.stringify(t.input));
            actual = evaluatedFn.apply(null, clonedArgs);

            if (t.matcher === 'custom' && typeof t.customMatch === 'function') {
              passed = t.customMatch(actual);
            } else {
              passed = this.deepEqual(actual, t.expected);
            }
          } catch (err) {
            error = err.message;
            passed = false;
          }

          const durationMs = (performance.now() - startTime).toFixed(2);
          if (!passed) allPassed = false;

          results.push({
            description: t.description || `Test Case #${index + 1}`,
            passed,
            expected: t.expected,
            actual,
            error,
            durationMs
          });
        });

      } catch (compileErr) {
        allPassed = false;
        results.push({
          description: 'Code Evaluation / Syntax Error',
          passed: false,
          error: compileErr.message,
          expected: 'Valid execution',
          actual: 'Execution Threw Exception',
          durationMs: '0.00'
        });
      } finally {
        console.log = originalConsoleLog;
        console.error = originalConsoleError;
      }

      this.consoleLogs = logs;
      this.lastTestResults = results;

      // Log submission to audit trail
      window.LMSStorage.logSubmission(currentUser.id, {
        challengeId: ch.id,
        trackId: this.activeTrackId,
        code: userCode,
        passed: allPassed && runAll,
        totalTests: ch.tests.length,
        passedTests: results.filter(r => r.passed).length
      });

      // Handle Success
      if (allPassed && runAll) {
        window.LMSStorage.recordSolved(currentUser.id, this.activeTrackId, ch.id, ch.xp || 100);
        this.triggerConfetti();
        this.updateTrackProgressBadges();
        this.renderSyllabus();
      }

      this.renderTestResults(results, allPassed && runAll);
      this.renderConsoleLogs(logs);
      this.switchConsoleTab('results');
    }

    renderTestResults(results, allPassed) {
      const container = document.getElementById('console-results');
      const badge = document.getElementById('tests-passed-badge');
      if (!container || !badge) return;

      const passedCount = results.filter(r => r.passed).length;
      badge.innerText = `${passedCount}/${results.length}`;

      container.innerHTML = `
        <div class="test-results-summary ${allPassed ? 'summary-passed' : 'summary-failed'}">
          <div style="font-weight: 800; font-size: 13px;">
            ${allPassed ? '🎉 All Test Cases Passed Successfully!' : `⚠️ ${results.length - passedCount} of ${results.length} Test Cases Failed`}
          </div>
          <div style="font-size: 11.5px; opacity: 0.9; margin-top: 2px;">
            ${allPassed ? 'Unit Mastered · XP Awarded · Ready for next unit.' : 'Review assertion failures below and refine your logic.'}
          </div>
        </div>
        <div class="test-cards-list">
          ${results.map((r, i) => `
            <div class="test-item ${r.passed ? 'test-item-pass' : 'test-item-fail'}">
              <div class="test-item-header">
                <span class="test-status-pill ${r.passed ? 'pill-pass' : 'pill-fail'}">${r.passed ? 'PASSED' : 'FAILED'}</span>
                <strong style="color: #1E293B; font-size: 12px; margin-left: 6px;">${r.description}</strong>
                <span style="margin-left: auto; font-size: 11px; color: #94A3B8;">${r.durationMs}ms</span>
              </div>
              ${!r.passed ? `
                <div class="test-item-details">
                  ${r.error ? `<div style="color: #EF4444; font-weight: 700;">Error: ${r.error}</div>` : ''}
                  <div><span style="color: #64748B;">Expected:</span> <code>${JSON.stringify(r.expected)}</code></div>
                  <div><span style="color: #64748B;">Received:</span> <code style="color: #EF4444;">${JSON.stringify(r.actual)}</code></div>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    renderConsoleLogs(logs) {
      const container = document.getElementById('console-logs');
      const badge = document.getElementById('logs-count-badge');
      if (!container || !badge) return;

      badge.innerText = logs.length;
      if (logs.length === 0) {
        container.innerHTML = '<p style="color: #94A3B8; font-size: 12px; padding: 12px;">No console.log statements captured during this execution.</p>';
        return;
      }

      container.innerHTML = `
        <div class="console-logs-list">
          ${logs.map(log => `
            <div class="console-log-row ${log.type === 'error' ? 'log-err' : ''}">
              <span class="log-prefix">&gt;</span>
              <span class="log-msg">${this.escapeHtml(log.message)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    resetConsoleViews() {
      const res = document.getElementById('console-results');
      const logs = document.getElementById('console-logs');
      const badgeRes = document.getElementById('tests-passed-badge');
      const badgeLogs = document.getElementById('logs-count-badge');

      if (res) res.innerHTML = '<p style="color: #94A3B8; font-size: 12px; padding: 12px;">Press "Submit &amp; Test All" or "Run Sample" to evaluate your solution.</p>';
      if (logs) logs.innerHTML = '<p style="color: #94A3B8; font-size: 12px; padding: 12px;">No console output captured yet.</p>';
      if (badgeRes) badgeRes.innerText = '0/0';
      if (badgeLogs) badgeLogs.innerText = '0';
    }

    switchConsoleTab(tab) {
      const resEl = document.getElementById('console-results');
      const logsEl = document.getElementById('console-logs');
      const tabResBtn = document.getElementById('tab-btn-results');
      const tabLogsBtn = document.getElementById('tab-btn-logs');

      if (tab === 'results') {
        if (resEl) resEl.style.display = 'block';
        if (logsEl) logsEl.style.display = 'none';
        if (tabResBtn) tabResBtn.classList.add('active');
        if (tabLogsBtn) tabLogsBtn.classList.remove('active');
      } else {
        if (resEl) resEl.style.display = 'none';
        if (logsEl) logsEl.style.display = 'block';
        if (tabResBtn) tabResBtn.classList.remove('active');
        if (tabLogsBtn) tabLogsBtn.classList.add('active');
      }
    }

    updateTrackProgressBadges() {
      const track = this.getActiveTrack();
      const currentUser = window.LMSStorage.getCurrentUser();
      if (!track || !currentUser) return;

      const userProg = window.LMSStorage.getUserProgress(currentUser.id, this.activeTrackId);
      const totalChallenges = track.challenges ? track.challenges.length : 0;
      const solvedCount = userProg.solvedIds ? userProg.solvedIds.length : 0;

      const solvedEl = document.getElementById('track-solved-display');
      if (solvedEl) solvedEl.innerText = `${solvedCount}/${totalChallenges}`;

      const totalXpEl = document.getElementById('user-xp-display');
      if (totalXpEl) {
        // Calculate total XP across all tracks
        const analytics = window.LMSStorage.getPlatformAnalytics();
        const stat = analytics.userStats.find(s => s.user.id === currentUser.id);
        totalXpEl.innerText = `${(stat?.totalXp || 0).toLocaleString()} XP`;
      }
    }

    triggerConfetti() {
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }

    deepEqual(a, b) {
      if (a === b) return true;
      if (a == null || b == null) return false;
      if (typeof a !== 'object' && typeof b !== 'object') return a === b;
      if (Array.isArray(a) !== Array.isArray(b)) return false;

      if (Array.isArray(a)) {
        if (a.length !== b.length) return false;
        for (let i = 0; i < a.length; i++) {
          if (!this.deepEqual(a[i], b[i])) return false;
        }
        return true;
      }

      const keysA = Object.keys(a);
      const keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;

      for (let key of keysA) {
        if (!keysB.includes(key)) return false;
        if (!this.deepEqual(a[key], b[key])) return false;
      }
      return true;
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
  window.LMSCore = new LMSCoreEngine();
})(window);
