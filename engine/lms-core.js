/**
 * Dataford Academy - Core LMS & Execution Engine
 * Manages dynamic track loading, syllabus rendering, code execution sandbox, and evaluation.
 */
(function(window) {
  'use strict';

  // Global registry of tech tracks
  window.TRACKS_REGISTRY = {
    'track-foundations': {
      id: 'track-foundations',
      name: 'Track 0: Low-Code to Pro-Code Foundations',
      icon: '🧭',
      file: 'data/track-foundations.js',
      description: 'Modern JS/TS, HTML/CSS/DOM, HTTP, Git/npm & Core SQL from a Mendix mental model'
    },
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
      this.activeSlideIndex = 0;
      this.consoleLogs = [];
      this.lastTestResults = [];
    }

    init() {
      this.initTrackSelector();
      this.initVoiceSelector();
      this.loadTrack(this.activeTrackId);
      this.setupEditorKeybindings();
    }

    initVoiceSelector() {
      const sel = document.getElementById('voice-accent-select');
      const saved = localStorage.getItem('tm_voice_pref') || 'en-IN-female';
      if (sel) sel.value = saved;
      if ('speechSynthesis' in window && window.speechSynthesis.getVoices) {
        window.speechSynthesis.getVoices();
      }
    }

    setVoicePreference(pref) {
      localStorage.setItem('tm_voice_pref', pref);
      if (this._isSpeakingSlide) {
        this.stopSlideSpeech();
        this.toggleSlideSpeech();
      }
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
      const userProgress = currentUser ? window.LMSStorage.getUserProgress(currentUser.id, this.activeTrackId) : { solvedIds: [] };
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
          <div class="syllabus-item ${isActive ? 'active' : ''} ${isSolved ? 'solved' : ''}" onclick="window.LMSCore.openUnitSlides(${index})">
            <span class="status-icon">${isSolved ? '✓' : (isActive ? '▶' : '○')}</span>
            <span class="challenge-title">${index + 1}. ${ch.title}</span>
            <span class="challenge-diff diff-${(ch.difficulty || 'easy').toLowerCase()}">${ch.difficulty || 'Easy'}</span>
          </div>
        `;
      });

      listEl.innerHTML = html;
    }

    openUnitSlides(index) {
      this.loadChallenge(index, false);
      this.activeSlideIndex = 0;
      this.enterSlidesMode();
      this.renderActiveSlide();
    }

    enterSlidesMode() {
      const container = document.querySelector('#view-arena .arena-container');
      if (container) {
        container.classList.remove('arena-mode-coding');
        container.classList.add('arena-mode-slides');
      }
    }

    exitSlidesMode() {
      this.stopSlideSpeech();
      if (typeof window.toggleFocusMode === 'function' && document.body.classList.contains('focus-mode-active')) {
        window.toggleFocusMode(false);
      }
      const container = document.querySelector('#view-arena .arena-container');
      if (container) {
        container.classList.remove('arena-mode-slides');
        container.classList.remove('arena-mode-coding');
      }
    }

    startHandsOnPractice() {
      this.stopSlideSpeech();
      this.enterCodingMode();
    }

    reviewSlides() {
      this.stopSlideSpeech();
      this.activeSlideIndex = 0;
      this.enterSlidesMode();
      this.renderActiveSlide();
    }

    goToSlide(slideIndex) {
      this.stopSlideSpeech();
      this.activeSlideIndex = Math.max(0, Math.min(2, slideIndex));
      this.renderActiveSlide();
    }

    prevSlide() {
      if (this.activeSlideIndex > 0) {
        this.stopSlideSpeech();
        this.activeSlideIndex--;
        this.renderActiveSlide();
      }
    }

    nextSlide() {
      this.stopSlideSpeech();
      if (this.activeSlideIndex < 2) {
        this.activeSlideIndex++;
        this.renderActiveSlide();
      } else {
        this.startHandsOnPractice();
      }
    }

    // --- Slide Voice Narration ("Explain Me" with Pause / Resume) ---
    getCurrentSpeechKey() {
      return `${this.activeTrackId}:${this.activeChallengeIndex}:${this.activeSlideIndex}`;
    }

    updateExplainButton(state) {
      const btn = document.getElementById('btn-explain-slide');
      const stopBtn = document.getElementById('btn-explain-stop');
      if (!btn) return;
      btn.classList.toggle('speaking', state === 'speaking');
      btn.classList.toggle('paused', state === 'paused');
      if (state === 'speaking') {
        btn.textContent = '⏸️ Pause';
      } else if (state === 'paused') {
        btn.textContent = '▶️ Resume';
      } else {
        btn.textContent = '🔊 Explain Me';
      }
      if (stopBtn) {
        stopBtn.style.display = (state === 'speaking' || state === 'paused') ? 'inline-flex' : 'none';
      }
    }

    stopSlideSpeech() {
      this._speechRunId = (this._speechRunId || 0) + 1;
      clearTimeout(this._speechPauseTimer);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      this._isSpeakingSlide = false;
      this._isPausedSlide = false;
      this._speechChunks = null;
      this._speechChunkIndex = 0;
      this._speechSlideKey = null;
      this.updateExplainButton('idle');
    }

    pauseSlideSpeech() {
      this._speechRunId = (this._speechRunId || 0) + 1;
      clearTimeout(this._speechPauseTimer);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      this._isSpeakingSlide = false;
      this._isPausedSlide = true;
      this.updateExplainButton('paused');
    }

    humanizeForSpeech(text) {
      return String(text || '')
        .replace(/[📘🏛️🔷⚡💡🏭📄🔍🎙️🚀🎯⏹️🔊⏸️▶️✓▶○]/g, ' ')
        .replace(/===/g, ' strictly equals ')
        .replace(/!==/g, ' is not equal to ')
        .replace(/=>/g, ' arrow ')
        .replace(/->|→/g, ' to ')
        .replace(/&&/g, ' and ')
        .replace(/\|\|/g, ' or ')
        .replace(/\be\.g\.,?/gi, 'for example,')
        .replace(/\bi\.e\.,?/gi, 'that is,')
        .replace(/\bvs\.?/gi, 'versus')
        // Split camelCase / PascalCase identifiers so TTS pronounces words naturally
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/_/g, ' ')
        // Expand common developer terms for natural pronunciation
        .replace(/\bJWT\b/g, 'J W T')
        .replace(/\bSQL\b/g, 'sequel')
        .replace(/\bAPI\b/g, 'A P I')
        .replace(/\bAPIs\b/g, 'A P Is')
        .replace(/\bCLI\b/g, 'C L I')
        .replace(/\bSDK\b/g, 'S D K')
        .replace(/\bXSS\b/g, 'cross site scripting')
        .replace(/\bORM\b/g, 'O R M')
        .replace(/\bRSC\b/g, 'React Server Components')
        .replace(/[{}\[\]();`<>]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    buildNaturalSpeechChunks() {
      const ch = this.getActiveChallenge();
      if (!ch) return [];

      const chunks = [];
      const pushClean = (raw) => {
        const cleaned = this.humanizeForSpeech(raw);
        if (!cleaned) return;
        // Split long blocks into natural sentence-sized chunks (< 200 chars) so TTS never clips
        const sentences = cleaned.match(/[^.!?]+[.!?]?/g) || [cleaned];
        let buf = '';
        sentences.forEach(s => {
          const part = s.trim();
          if (!part) return;
          if ((buf + ' ' + part).trim().length > 190 && buf) {
            chunks.push(buf.trim());
            buf = part;
          } else {
            buf = (buf ? buf + ' ' : '') + part;
          }
        });
        if (buf.trim()) chunks.push(buf.trim());
      };

      if (this.activeSlideIndex === 0) {
        pushClean(`Let's understand ${ch.title}.`);
        const viewport = document.getElementById('slide-viewport');
        const proseEl = viewport ? viewport.querySelector('.slide-prose') : null;
        if (proseEl) {
          const clone = proseEl.cloneNode(true);
          clone.querySelectorAll('pre').forEach(pre => {
            const cue = document.createElement('p');
            cue.textContent = 'Take a look at the code snippet shown on screen.';
            pre.replaceWith(cue);
          });
          pushClean(clone.innerText || clone.textContent);
        }
        const mendix = ch.mendixComparison || {};
        const rosetta = ch.mendixRosetta || {};
        const inMendix = mendix.inMendix || rosetta.explanation;
        const inFullStack = mendix.inFullStack;
        const bridge = mendix.mentalBridge || rosetta.title;
        if (inMendix) pushClean(`How this works in Mendix: ${inMendix}`);
        if (inFullStack) pushClean(`And in Full-Stack: ${inFullStack}`);
        if (bridge) pushClean(`Key mental model takeaway: ${bridge}`);
      } else if (this.activeSlideIndex === 1) {
        const rt = ch.realtimeExample || {};
        pushClean(`Let's look at a real-time production example for ${ch.title}.`);
        if (rt.title) pushClean(rt.title);
        if (rt.scenario) pushClean(rt.scenario);
        pushClean('You can review the production code example on your screen.');
        if (rt.walkthrough) pushClean(`Here is how the code works: ${rt.walkthrough}`);
      } else {
        const questions = Array.isArray(ch.interviewQuestions) && ch.interviewQuestions.length > 0
          ? ch.interviewQuestions
          : (ch.interviewQuestion ? [ch.interviewQuestion] : []);
        pushClean(`Let's review the top interview questions for ${ch.title}.`);
        questions.forEach((iq, idx) => {
          const firms = iq.targetFirms ? `commonly asked at ${iq.targetFirms}` : '';
          pushClean(`Question ${idx + 1}, ${firms}: ${iq.question || ''}`);
          if (iq.whatInterviewerExpects) pushClean(`What the interviewer expects: ${iq.whatInterviewerExpects}`);
          if (iq.trapToAvoid) pushClean(`Common trap to avoid: ${iq.trapToAvoid}`);
          if (iq.modelAnswer) pushClean(`Model answer: ${iq.modelAnswer}`);
        });
      }

      return chunks;
    }

    pickNaturalVoice() {
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      if (!voices.length) return null;

      const pref = (document.getElementById('voice-accent-select')?.value)
        || localStorage.getItem('tm_voice_pref')
        || 'en-IN-female';

      const femaleHints = /female|neerja|heera|raveena|veena|aditi|lekha|priya|kavya|aria|jenny|michelle|samantha|zira|sonia|libby|hazel|kate|serena|susan|natasha/i;
      const maleHints = /\bmale\b|prabhat|ravi|hemant|guy|david|mark|george|ryan|daniel/i;

      const matchByLangAndGender = (langRegex, preferFemale) => {
        const langVoices = voices.filter(v => langRegex.test(v.lang) || langRegex.test(v.name));
        if (!langVoices.length) return null;
        const genderRegex = preferFemale ? femaleHints : maleHints;
        return langVoices.find(v => /natural/i.test(v.name) && genderRegex.test(v.name))
          || langVoices.find(v => genderRegex.test(v.name))
          || langVoices.find(v => /natural/i.test(v.name))
          || langVoices[0];
      };

      if (pref === 'en-IN-female') {
        return matchByLangAndGender(/en[-_]IN|india/i, true)
          || matchByLangAndGender(/en/i, true);
      }
      if (pref === 'en-IN-male') {
        return matchByLangAndGender(/en[-_]IN|india/i, false)
          || matchByLangAndGender(/en/i, false);
      }
      if (pref === 'en-US-female') {
        return matchByLangAndGender(/en[-_]US/i, true)
          || matchByLangAndGender(/en/i, true);
      }
      if (pref === 'en-GB-female') {
        return matchByLangAndGender(/en[-_]GB/i, true)
          || matchByLangAndGender(/en/i, true);
      }

      return voices.find(v => /en/i.test(v.lang) && /natural/i.test(v.name))
        || voices.find(v => /en/i.test(v.lang) && /google us english|google uk english|aria|jenny|neerja|samantha/i.test(v.name))
        || voices.find(v => /en/i.test(v.lang))
        || null;
    }

    toggleSlideSpeech() {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        alert('Voice narration is not supported in this browser.');
        return;
      }

      if (this._isSpeakingSlide) {
        this.pauseSlideSpeech();
        return;
      }

      const key = this.getCurrentSpeechKey();
      const canResume = this._isPausedSlide
        && this._speechSlideKey === key
        && Array.isArray(this._speechChunks)
        && this._speechChunkIndex < this._speechChunks.length;

      if (!canResume) {
        this._speechChunks = this.buildNaturalSpeechChunks();
        this._speechChunkIndex = 0;
        this._speechSlideKey = key;
      }

      const chunks = this._speechChunks || [];
      if (!chunks.length) return;

      window.speechSynthesis.cancel();
      const runId = (this._speechRunId = (this._speechRunId || 0) + 1);
      const voice = this.pickNaturalVoice();

      this._isSpeakingSlide = true;
      this._isPausedSlide = false;
      this.updateExplainButton('speaking');

      const speakIndex = (idx) => {
        if (this._speechRunId !== runId) return;
        this._speechChunkIndex = idx;
        if (idx >= chunks.length) {
          this.stopSlideSpeech();
          return;
        }

        const line = chunks[idx];
        const utterance = new SpeechSynthesisUtterance(line);
        const isQuestion = line.trim().endsWith('?');
        utterance.rate = isQuestion ? 0.98 : 0.95;
        utterance.pitch = isQuestion ? 1.04 : 1.0;
        if (voice) utterance.voice = voice;

        utterance.onend = () => {
          if (this._speechRunId !== runId) return;
          this._speechChunkIndex = idx + 1;
          this._speechPauseTimer = setTimeout(() => speakIndex(idx + 1), 130);
        };
        utterance.onerror = () => {
          if (this._speechRunId !== runId) return;
          this._isSpeakingSlide = false;
          this.updateExplainButton('idle');
        };

        window.speechSynthesis.speak(utterance);
      };

      speakIndex(this._speechChunkIndex || 0);
    }

    renderActiveSlide() {
      const ch = this.getActiveChallenge();
      const track = this.getActiveTrack();
      if (!ch || !track) return;

      const badge = document.getElementById('slide-unit-badge');
      const title = document.getElementById('slide-unit-title');
      const viewport = document.getElementById('slide-viewport');
      const counter = document.getElementById('slide-counter-label');
      const prevBtn = document.getElementById('btn-prev-slide');
      const nextBtn = document.getElementById('btn-next-slide');

      if (badge) badge.textContent = `Unit ${this.activeChallengeIndex + 1} of ${track.challenges.length}`;
      if (title) title.textContent = ch.title;
      if (counter) counter.textContent = `Slide ${this.activeSlideIndex + 1} of 3`;

      document.querySelectorAll('#slide-stepper .slide-step-btn[data-slide]').forEach(btn => {
        const idx = parseInt(btn.getAttribute('data-slide'), 10);
        btn.classList.toggle('active', idx === this.activeSlideIndex);
      });

      if (prevBtn) prevBtn.disabled = this.activeSlideIndex === 0;
      if (nextBtn) {
        nextBtn.textContent = this.activeSlideIndex === 2 ? '🚀 Start Hands-On Practice →' : 'Next Slide ▶';
      }

      if (!viewport) return;

      if (this.activeSlideIndex === 0) {
        viewport.innerHTML = this.buildConceptSlideHtml(ch, track);
      } else if (this.activeSlideIndex === 1) {
        viewport.innerHTML = this.buildRealtimeSlideHtml(ch, track);
      } else {
        viewport.innerHTML = this.buildInterviewSlideHtml(ch);
      }
      viewport.scrollTop = 0;
    }

    buildConceptSlideHtml(ch, track) {
      const conceptHtml = ch.beginnerGuide || ch.conceptExplanation || '<p>Concept overview loading...</p>';
      const mendix = ch.mendixComparison || {};
      const rosetta = ch.mendixRosetta || {};

      const mendixSide = mendix.inMendix || rosetta.explanation || 'In Mendix Studio Pro, this behavior is abstracted inside built-in platform widgets, Microflows, or the Domain Model.';
      const fullStackSide = mendix.inFullStack || `In ${track.title || 'Full-Stack'}, you implement this explicitly in code with full control over memory, execution order, and edge cases.`;
      const mentalBridge = mendix.mentalBridge || rosetta.title || 'Translate your Mendix visual/declarative intuition directly into explicit full-stack code.';

      return `
        <div class="slide-card">
          <span class="slide-section-badge">📘 Slide 1 · Beginner Concept Mastery &amp; Mendix Bridge</span>
          <div class="slide-prose">${conceptHtml}</div>

          <div class="mendix-comparison-section">
            <div class="mendix-comparison-header">
              <h4>🏛️ How This Works in Mendix vs. Full-Stack</h4>
              <span class="mendix-bridge-tag">Mendix Developer Bridge</span>
            </div>
            <div class="mendix-comparison-grid">
              <div class="mendix-col-card col-mendix">
                <div class="mendix-col-title">🔷 How It's Done in Mendix</div>
                <div class="mendix-col-body">${mendixSide}</div>
              </div>
              <div class="mendix-col-card col-fullstack">
                <div class="mendix-col-title">⚡ How It's Done in Full-Stack</div>
                <div class="mendix-col-body">${fullStackSide}</div>
              </div>
            </div>
            <div class="mendix-takeaway-bar">
              <strong>💡 Mental Model Bridge:</strong> ${mentalBridge}
            </div>
          </div>
        </div>
      `;
    }

    buildRealtimeSlideHtml(ch, track) {
      const rt = ch.realtimeExample || {};
      const scenarioTitle = rt.title || `Real-Time Production Application: ${ch.title}`;
      const scenarioDesc = rt.scenario || `In production enterprise platforms (such as NexusTrade, Stripe, or high-traffic SaaS portals), engineers use <code>${ch.functionName || 'this pattern'}()</code> to guarantee correctness, predictable latency, and safe edge-case handling under real user load.`;
      const codeSnippet = rt.code || ch.referenceSolution || ch.starterCode || '// Production snippet';
      const walkthrough = rt.walkthrough || `Notice how the implementation separates validation, core transformation, and deterministic return state so it can be unit-tested and reused across services in <strong>${track.title || 'this stack'}</strong>.`;

      return `
        <div class="slide-card">
          <span class="slide-section-badge">🏭 Slide 2 · Real-Time Enterprise Application &amp; Code</span>
          <div class="realtime-app-banner">
            <h4>${scenarioTitle}</h4>
            <p>${scenarioDesc}</p>
          </div>
          <div class="realtime-code-panel">
            <div class="realtime-code-header">
              <span>📄 Production Code Example (${ch.functionName || 'implementation'}.js)</span>
              <span>Real-Time Pattern</span>
            </div>
            <pre><code>${this.escapeHtml(codeSnippet)}</code></pre>
          </div>
          <div class="slide-prose">
            <h4>🔍 Code Walkthrough</h4>
            <p>${walkthrough}</p>
          </div>
        </div>
      `;
    }

    buildInterviewSlideHtml(ch) {
      const questions = Array.isArray(ch.interviewQuestions) && ch.interviewQuestions.length > 0
        ? ch.interviewQuestions
        : (ch.interviewQuestion ? [ch.interviewQuestion] : []);

      if (questions.length === 0) {
        return `
          <div class="slide-card">
            <span class="slide-section-badge">🎙️ Slide 3 · Top Interview Questions</span>
            <p class="slide-prose">No interview questions recorded for this unit yet. Click <strong>Start Hands-On Practice →</strong> to begin coding!</p>
          </div>
        `;
      }

      const cardsHtml = questions.map((iq, idx) => `
        <div class="interview-question-box" style="margin: 0;">
          <div class="interview-header">
            <span class="interview-tag">🎙️ Question ${idx + 1} of ${questions.length}</span>
            <span class="interview-company-badge">${iq.targetFirms || 'FAANG / GCC Senior'}</span>
          </div>
          <div class="interview-question-title">${iq.question || ''}</div>
          <div class="interview-accordion">
            <div class="interview-acc-header" onclick="window.LMSCore.toggleSlideAcc('slide-iq-exp-${idx}')">
              <span>What Interviewer Expects (Mental Model)</span>
              <span id="slide-iq-exp-${idx}-icon">−</span>
            </div>
            <div class="interview-acc-body active" id="slide-iq-exp-${idx}-body">${iq.whatInterviewerExpects || ''}</div>
          </div>
          <div class="interview-accordion">
            <div class="interview-acc-header" onclick="window.LMSCore.toggleSlideAcc('slide-iq-trap-${idx}')">
              <span>Trap to Avoid (Common Candidate Blunders)</span>
              <span id="slide-iq-trap-${idx}-icon">+</span>
            </div>
            <div class="interview-acc-body" id="slide-iq-trap-${idx}-body">${iq.trapToAvoid || ''}</div>
          </div>
          <div class="interview-accordion">
            <div class="interview-acc-header" onclick="window.LMSCore.toggleSlideAcc('slide-iq-ans-${idx}')">
              <span>Model Senior/Architect Answer</span>
              <span id="slide-iq-ans-${idx}-icon">+</span>
            </div>
            <div class="interview-acc-body" id="slide-iq-ans-${idx}-body">${iq.modelAnswer || ''}</div>
          </div>
        </div>
      `).join('');

      return `
        <div class="slide-card">
          <span class="slide-section-badge">🎙️ Slide 3 · Important Interview Questions (${questions.length})</span>
          ${cardsHtml}
        </div>
      `;
    }

    toggleSlideAcc(prefix) {
      const body = document.getElementById(`${prefix}-body`);
      const icon = document.getElementById(`${prefix}-icon`);
      if (!body || !icon) return;
      const isOpen = body.classList.contains('active');
      body.classList.toggle('active', !isOpen);
      icon.textContent = isOpen ? '+' : '−';
    }

    enterCodingMode() {
      const container = document.querySelector('#view-arena .arena-container');
      if (container) {
        container.classList.remove('arena-mode-slides');
        container.classList.add('arena-mode-coding');
      }
    }

    exitCodingMode() {
      if (typeof window.toggleFocusMode === 'function' && document.body.classList.contains('focus-mode-active')) {
        window.toggleFocusMode(false);
      }
      const container = document.querySelector('#view-arena .arena-container');
      if (container) {
        container.classList.remove('arena-mode-coding');
        container.classList.remove('arena-mode-slides');
      }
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
      const savedCode = currentUser ? window.LMSStorage.getUserCode(currentUser.id, ch.id) : null;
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
      if (currentUser) window.LMSStorage.resetUserCode(currentUser.id, ch.id);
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
          if (currentUser) window.LMSStorage.saveUserCode(currentUser.id, ch.id, editor.value);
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
      if (currentUser) window.LMSStorage.saveUserCode(currentUser.id, ch.id, userCode);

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
      if (currentUser) {
        window.LMSStorage.recordSubmission(
          currentUser.id,
          this.activeTrackId,
          ch.id,
          userCode,
          allPassed && runAll,
          ch.tests.length,
          results.filter(r => r.passed).length
        );
      }

      // Handle Success
      if (allPassed && runAll && currentUser) {
        window.LMSStorage.recordSolved(currentUser.id, this.activeTrackId, ch.id);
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
            ${allPassed ? 'Unit Mastered · Progress Saved · Ready for next unit.' : 'Review assertion failures below and refine your logic.'}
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

      const etaEl = document.getElementById('user-eta-display');
      const etaGoalEl = document.getElementById('user-eta-goal-label');
      const etaPaceValEl = document.getElementById('user-eta-pace-value');
      const etaFillEl = document.getElementById('user-eta-fill');
      const etaBadge = document.getElementById('user-eta-badge');
      const milestonesEl = document.getElementById('goal-eta-milestones');

      if (etaEl && typeof window.LMSStorage.getUserGoalETA === 'function') {
        const trackEntries = Object.values(window.TRACKS_REGISTRY || {});
        const totalGoalUnits = trackEntries.length * 50 || 350;
        const eta = window.LMSStorage.getUserGoalETA(currentUser.id, totalGoalUnits);

        if (etaGoalEl) {
          etaGoalEl.innerText = `${eta.totalSolved} / ${eta.totalGoalUnits} Units (${eta.percent}%)`;
        }
        if (etaPaceValEl) {
          etaPaceValEl.innerText = `${eta.pacePerDay}`;
        }
        etaEl.innerText = eta.completed
          ? '🎉 All 7 Milestones Completed!'
          : `📅 Goal ETA: ${eta.etaDateStr} (~${eta.daysLeft}d left)`;
        if (etaFillEl) {
          etaFillEl.style.width = `${eta.percent}%`;
        }
        if (etaBadge) etaBadge.title = eta.tooltip;

        if (milestonesEl) {
          const shortLabels = {
            'track-foundations': 'T0: Foundations',
            'track-react': 'T1: React UI',
            'track-node': 'T2: Node.js',
            'track-api': 'T3: API & Next',
            'track-storage': 'T4: Storage',
            'track-security': 'T5: Security',
            'track-mendix': 'T6: Mendix Core'
          };
          milestonesEl.innerHTML = trackEntries.map((t, idx) => {
            const p = window.LMSStorage.getUserProgress(currentUser.id, t.id);
            const doneCount = (p && Array.isArray(p.solvedIds)) ? p.solvedIds.length : 0;
            const isDone = doneCount >= 50;
            const isActive = t.id === this.activeTrackId;
            const cls = isDone ? 'milestone-done' : (isActive ? 'milestone-active' : '');
            const label = shortLabels[t.id] || t.name;
            return `
              <div class="eta-milestone-item ${cls}" onclick="window.LMSCore.switchTrack('${t.id}')" title="${t.name}: ${doneCount}/50 units completed">
                <span class="eta-milestone-dot">${isDone ? '✓' : idx}</span>
                <span class="eta-milestone-label">${label} (${doneCount}/50)</span>
              </div>
            `;
          }).join('');
        }
      }
    }

    adjustUserPace(delta) {
      const currentUser = window.LMSStorage.getCurrentUser();
      if (!currentUser || typeof window.LMSStorage.getUserGoalETA !== 'function') return;
      const totalGoalUnits = Object.keys(window.TRACKS_REGISTRY || {}).length * 50 || 350;
      const currentEta = window.LMSStorage.getUserGoalETA(currentUser.id, totalGoalUnits);
      const nextPace = (currentEta.pacePerDay || 3) + delta;
      window.LMSStorage.setUserTargetPace(currentUser.id, nextPace);
      this.updateTrackProgressBadges();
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
