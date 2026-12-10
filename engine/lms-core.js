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
      const selectEl = document.getElementById('track-selector');
      if (selectEl) selectEl.value = trackId;
      this.activeChallengeIndex = 0;
      this.exitCodingMode();
      this.loadTrack(trackId);
      this.syncArenaHash();
    }

    loadTrack(trackId) {
      const trackMeta = window.TRACKS_REGISTRY[trackId];
      if (!trackMeta) return;

      if (window.TRACK_DATA[trackId]) {
        this.onTrackLoaded(trackId);
      } else {
        this._loadingTracks = this._loadingTracks || new Set();
        if (this._loadingTracks.has(trackId)) return;
        this._loadingTracks.add(trackId);
        // Dynamic script loading
        const script = document.createElement('script');
        script.src = trackMeta.file;
        script.onload = () => {
          this._loadingTracks.delete(trackId);
          this.onTrackLoaded(trackId);
        };
        script.onerror = () => {
          this._loadingTracks.delete(trackId);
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
      if (this._pendingRoute && this._pendingRoute.trackId === trackId) {
        const route = this._pendingRoute;
        this._pendingRoute = null;
        this.applyArenaRouteState(route.unit1Based, route.mode, route.slide1Based);
      } else {
        this.loadChallenge(0, false);
      }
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

    getArenaHash() {
      const container = document.querySelector('#view-arena .arena-container');
      const track = this.activeTrackId || 'track-foundations';
      if (container && container.classList.contains('arena-mode-coding')) {
        return `#/arena/${track}/${this.activeChallengeIndex + 1}/practice`;
      }
      if (container && container.classList.contains('arena-mode-slides')) {
        return `#/arena/${track}/${this.activeChallengeIndex + 1}/slide/${this.activeSlideIndex + 1}`;
      }
      return `#/arena/${track}`;
    }

    syncArenaHash() {
      if (this._suppressHashSync) return;
      const arenaView = document.getElementById('view-arena');
      if (arenaView && !arenaView.classList.contains('active')) return;
      const nextHash = this.getArenaHash();
      if (window.location.hash !== nextHash) {
        history.pushState(null, '', nextHash);
      }
    }

    navigateToArenaRoute(trackId, unit1Based, mode, slide1Based) {
      const targetTrack = (trackId && window.TRACKS_REGISTRY[trackId]) ? trackId : this.activeTrackId;
      this._suppressHashSync = true;
      try {
        if (targetTrack !== this.activeTrackId || !window.TRACK_DATA[targetTrack]) {
          this._pendingRoute = { trackId: targetTrack, unit1Based, mode, slide1Based };
          this.activeTrackId = targetTrack;
          localStorage.setItem('lms_active_track_id', targetTrack);
          const selectEl = document.getElementById('track-selector');
          if (selectEl) selectEl.value = targetTrack;
          this.loadTrack(targetTrack);
        } else {
          this.applyArenaRouteState(unit1Based, mode, slide1Based);
        }
      } finally {
        this._suppressHashSync = false;
      }
    }

    applyArenaRouteState(unit1Based, mode, slide1Based) {
      this._suppressHashSync = true;
      try {
        if (!unit1Based || Number.isNaN(unit1Based)) {
          this.exitCodingMode();
          return;
        }
        const track = this.getActiveTrack();
        const maxIdx = track && track.challenges ? track.challenges.length - 1 : 0;
        const idx = Math.max(0, Math.min(maxIdx, unit1Based - 1));
        if (mode === 'practice') {
          this.loadChallenge(idx, true);
        } else {
          this.loadChallenge(idx, false);
          this.activeSlideIndex = Math.max(0, Math.min(2, (slide1Based || 1) - 1));
          this.enterSlidesMode();
          this.renderActiveSlide();
        }
      } finally {
        this._suppressHashSync = false;
      }
    }

    openUnitSlides(index) {
      this.loadChallenge(index, false);
      this.activeSlideIndex = 0;
      this.enterSlidesMode();
      this.renderActiveSlide();
      this.syncArenaHash();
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
      this.syncArenaHash();
    }

    startHandsOnPractice() {
      this.stopSlideSpeech();
      this.enterCodingMode();
      this.syncArenaHash();
    }

    reviewSlides() {
      this.stopSlideSpeech();
      this.activeSlideIndex = 0;
      this.enterSlidesMode();
      this.renderActiveSlide();
      this.syncArenaHash();
    }

    goToSlide(slideIndex) {
      this.stopSlideSpeech();
      this.activeSlideIndex = Math.max(0, Math.min(2, slideIndex));
      this.renderActiveSlide();
      this.syncArenaHash();
    }

    prevSlide() {
      if (this.activeSlideIndex > 0) {
        this.stopSlideSpeech();
        this.activeSlideIndex--;
        this.renderActiveSlide();
        this.syncArenaHash();
      }
    }

    nextSlide() {
      this.stopSlideSpeech();
      if (this.activeSlideIndex < 2) {
        this.activeSlideIndex++;
        this.renderActiveSlide();
        this.syncArenaHash();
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

    clearSpeechHighlight() {
      document.querySelectorAll('.speech-highlight-active').forEach(el => {
        el.classList.remove('speech-highlight-active');
      });
    }

    highlightSpeechElement(el) {
      this.clearSpeechHighlight();
      if (!el || !el.isConnected) return;
      // Auto-expand collapsed interview accordion if we're reading its body
      const accBody = el.closest && el.closest('.interview-acc-body');
      if (accBody && !accBody.classList.contains('active')) {
        accBody.classList.add('active');
      }
      el.classList.add('speech-highlight-active');
      if (typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
      this.clearSpeechHighlight();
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
      const viewport = document.getElementById('slide-viewport');
      if (!ch || !viewport) return [];

      const chunks = [];
      const pushClean = (raw, targetEl = null) => {
        const cleaned = this.humanizeForSpeech(raw);
        if (!cleaned) return;
        const sentences = cleaned.match(/[^.!?]+[.!?]?/g) || [cleaned];
        let buf = '';
        sentences.forEach(s => {
          const part = s.trim();
          if (!part) return;
          if ((buf + ' ' + part).trim().length > 190 && buf) {
            chunks.push({ text: buf.trim(), targetEl });
            buf = part;
          } else {
            buf = (buf ? buf + ' ' : '') + part;
          }
        });
        if (buf.trim()) chunks.push({ text: buf.trim(), targetEl });
      };

      if (this.activeSlideIndex === 0) {
        pushClean(`Let's understand ${ch.title}.`, document.getElementById('slide-unit-title'));
        const proseEl = viewport.querySelector('.slide-prose');
        if (proseEl) {
          const blocks = proseEl.querySelectorAll('h3, h4, p, li, pre');
          if (blocks.length > 0) {
            blocks.forEach(block => {
              if (block.tagName === 'PRE') {
                pushClean('Take a look at the code snippet shown on screen.', block);
              } else if (block.tagName === 'P' && block.closest('li')) {
                return;
              } else {
                pushClean(block.innerText || block.textContent, block);
              }
            });
          } else {
            pushClean(proseEl.innerText || proseEl.textContent, proseEl);
          }
        }

        const mendixCard = viewport.querySelector('.mendix-col-card.col-mendix');
        const fullStackCard = viewport.querySelector('.mendix-col-card.col-fullstack');
        const bridgeBar = viewport.querySelector('.mendix-takeaway-bar');

        const mendix = ch.mendixComparison || {};
        const rosetta = ch.mendixRosetta || {};
        const inMendix = mendix.inMendix || rosetta.explanation;
        const inFullStack = mendix.inFullStack;
        const bridge = mendix.mentalBridge || rosetta.title;
        if (inMendix) pushClean(`How this works in Mendix: ${inMendix}`, mendixCard);
        if (inFullStack) pushClean(`And in Full-Stack: ${inFullStack}`, fullStackCard);
        if (bridge) pushClean(`Key mental model takeaway: ${bridge}`, bridgeBar);
      } else if (this.activeSlideIndex === 1) {
        const rt = ch.realtimeExample || {};
        const bannerEl = viewport.querySelector('.realtime-app-banner');
        const codePanel = viewport.querySelector('.realtime-code-panel');
        const walkthroughEl = viewport.querySelector('.slide-prose');
        pushClean(`Let's look at a real-time production example for ${ch.title}.`, bannerEl);
        if (rt.title) pushClean(rt.title, bannerEl);
        if (rt.scenario) pushClean(rt.scenario, bannerEl);
        pushClean('You can review the production code example on your screen.', codePanel);
        if (rt.walkthrough) pushClean(`Here is how the code works: ${rt.walkthrough}`, walkthroughEl);
      } else {
        const questions = Array.isArray(ch.interviewQuestions) && ch.interviewQuestions.length > 0
          ? ch.interviewQuestions
          : (ch.interviewQuestion ? [ch.interviewQuestion] : []);
        const boxes = viewport.querySelectorAll('.interview-question-box');
        pushClean(`Let's review the top interview questions for ${ch.title}.`, viewport.querySelector('.slide-section-badge'));
        questions.forEach((iq, idx) => {
          const box = boxes[idx] || null;
          const qTitle = box ? box.querySelector('.interview-question-title') : null;
          const expBody = document.getElementById(`slide-iq-exp-${idx}-body`);
          const trapBody = document.getElementById(`slide-iq-trap-${idx}-body`);
          const ansBody = document.getElementById(`slide-iq-ans-${idx}-body`);
          const firms = iq.targetFirms ? `commonly asked at ${iq.targetFirms}` : '';
          pushClean(`Question ${idx + 1}, ${firms}: ${iq.question || ''}`, qTitle || box);
          if (iq.whatInterviewerExpects) pushClean(`What the interviewer expects: ${iq.whatInterviewerExpects}`, expBody || box);
          if (iq.trapToAvoid) pushClean(`Common trap to avoid: ${iq.trapToAvoid}`, trapBody || box);
          if (iq.modelAnswer) pushClean(`Model answer: ${iq.modelAnswer}`, ansBody || box);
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

        const item = chunks[idx];
        const line = typeof item === 'string' ? item : item.text;
        const targetEl = item && item.targetEl ? item.targetEl : null;
        this.highlightSpeechElement(targetEl);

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
            <pre><code>${this.highlightJsSyntax(codeSnippet)}</code></pre>
          </div>
          <div class="slide-prose">
            <h4>🔍 Detailed Code Walkthrough &amp; Syntax Breakdown</h4>
            ${this.buildDetailedWalkthroughHtml(codeSnippet, walkthrough)}
          </div>
        </div>
      `;
    }

    explainCodeLine(trimmed, ctx = {}) {
      const stripTrail = (s) => s.replace(/[;,]+$/, '').trim();
      const esc = (s) => this.escapeHtml(s);

      // 1. Comments
      if (/^\/\*\*?|^\*\s|^\*\/$/.test(trimmed)) {
        const text = trimmed.replace(/^\/\*+\s*|\s*\*+\/$|^\*\s?/g, '').trim();
        return text
          ? `Documentation comment: <em>${esc(text)}</em> — documents intent, parameters, or invariants for future maintainers.`
          : 'Opens or closes a multi-line JSDoc / block comment explaining the code below.';
      }
      if (/^\/\//.test(trimmed)) {
        return `Inline developer comment: <em>${esc(trimmed.replace(/^\/\/\s*/, ''))}</em> — clarifies why this step exists without affecting runtime execution.`;
      }
      if (/^--/.test(trimmed)) {
        return `SQL comment: <em>${esc(trimmed.replace(/^--\s*/, ''))}</em> — annotates the query for readability.`;
      }

      // 2. Imports & Exports
      if (/^import\s+/.test(trimmed)) {
        const fromMatch = trimmed.match(/from\s+['"]([^'"]+)['"]/);
        const mod = fromMatch ? fromMatch[1] : 'an external module';
        const namedMatch = trimmed.match(/^import\s+\{([^}]+)\}/);
        if (namedMatch) {
          return `Imports <code>${esc(namedMatch[1].trim())}</code> from <code>${esc(mod)}</code> so this file can reuse those utilities without reimplementing them.`;
        }
        const defMatch = trimmed.match(/^import\s+([A-Za-z_$][\w$]*)/);
        if (defMatch) {
          return `Imports <code>${esc(defMatch[1])}</code> from <code>${esc(mod)}</code> to bring that dependency into scope.`;
        }
        return `Loads module dependencies from <code>${esc(mod)}</code> into the current file scope.`;
      }
      if (/^export\s+default\b/.test(trimmed)) {
        return `Exports <code>${esc(stripTrail(trimmed.replace(/^export\s+default\s+/, '')))}</code> as the module's default export so other files can import it directly.`;
      }

      // 3. Classes, Constructors, Interfaces, Types
      if (/^(export\s+)?class\s+([A-Za-z_$][\w$]*)/.test(trimmed)) {
        const clsName = trimmed.match(/class\s+([A-Za-z_$][\w$]*)/)?.[1] || 'Class';
        return `Defines <code>class ${esc(clsName)}</code> as a reusable blueprint that encapsulates related state and behavior together.`;
      }
      if (/^(export\s+)?interface\s+([A-Za-z_$][\w$]*)/.test(trimmed)) {
        const name = trimmed.match(/interface\s+([A-Za-z_$][\w$]*)/)?.[1] || 'Interface';
        return `Declares TypeScript interface <code>${esc(name)}</code> to enforce a strict compile-time shape contract on objects.`;
      }
      if (/^(export\s+)?type\s+([A-Za-z_$][\w$]*)\s*=/.test(trimmed)) {
        const name = trimmed.match(/type\s+([A-Za-z_$][\w$]*)/)?.[1] || 'Type';
        return `Defines TypeScript type alias <code>${esc(name)}</code> so callers and implementations share exact type checking.`;
      }
      if (/^constructor\s*\(/.test(trimmed)) {
        return 'Class constructor: runs automatically on <code>new</code> to initialize instance state before any methods are called.';
      }
      if (/^this\.[A-Za-z_$][\w$]*\s*=/.test(trimmed)) {
        const prop = trimmed.match(/^this\.([A-Za-z_$][\w$]*)/)?.[1] || 'property';
        return `Stores <code>${esc(prop)}</code> on the current instance (<code>this</code>) so every method on the object shares that state.`;
      }

      // 4. Functions & Methods
      if (/^(export\s+)?(async\s+)?function\s+([A-Za-z_$][\w$]*)/.test(trimmed)) {
        const fnName = trimmed.match(/function\s+([A-Za-z_$][\w$]*)/)?.[1] || 'function';
        const isAsync = /\basync\b/.test(trimmed);
        return `Declares ${isAsync ? 'an asynchronous ' : 'a reusable '}function <code>${esc(fnName)}</code> with its input parameters so logic can be tested and reused cleanly.`;
      }
      if (/^(async\s+)?[A-Za-z_$][\w$]*\s*\([^)]*\)\s*\{$/.test(trimmed) && !/^(if|for|while|switch|catch)\b/.test(trimmed)) {
        const methodName = trimmed.match(/([A-Za-z_$][\w$]*)\s*\(/)?.[1] || 'method';
        return `Defines method <code>${esc(methodName)}(...)</code> on the class or object to encapsulate this operation.`;
      }

      // 5. Return & Throw
      if (/^return\b/.test(trimmed)) {
        if (trimmed === 'return {' || /^return\s+\{$/.test(trimmed)) {
          return 'Returns a newly constructed object literal from the function, keeping the original inputs untouched (immutable update).';
        }
        if (trimmed === 'return [' || /^return\s+\[$/.test(trimmed)) {
          return 'Returns a newly constructed array literal containing the computed items.';
        }
        if (/\.map\s*\(/.test(trimmed)) {
          return 'Returns a new transformed array produced by <code>.map()</code> without mutating the original array.';
        }
        const expr = stripTrail(trimmed.replace(/^return\s*/, ''));
        return expr
          ? `Exits the function immediately and returns <code>${esc(expr)}</code> to the caller.`
          : 'Exits the function immediately without returning a value.';
      }
      if (/^throw\s+/.test(trimmed)) {
        const errExpr = stripTrail(trimmed.replace(/^throw\s+/, ''));
        return `Raises <code>${esc(errExpr)}</code> to fail fast on invalid state so upstream error handlers can catch it.`;
      }

      // 6. Destructuring & Variable Declarations (supports optional TypeScript `: Type`)
      if (/^(export\s+)?const\s+\{[^}]+\}\s*=/.test(trimmed)) {
        const keys = trimmed.match(/\{([^}]+)\}/)?.[1]?.trim() || 'properties';
        return `Unpacks <code>${esc(keys)}</code> via <strong>object destructuring</strong> into local constants for concise, readable access.`;
      }
      if (/^(export\s+)?const\s+\[[^\]]+\]\s*=/.test(trimmed)) {
        const items = trimmed.match(/\[([^\]]+)\]/)?.[1]?.trim() || 'items';
        return `Extracts positional elements <code>${esc(items)}</code> via <strong>array destructuring</strong> into named constants.`;
      }
      if (/^(export\s+)?const\s+([A-Za-z_$][\w$]*)(?:\s*:[^=]+)?\s*=/.test(trimmed)) {
        const varName = trimmed.match(/const\s+([A-Za-z_$][\w$]*)/)?.[1] || 'variable';
        const rhs = stripTrail(trimmed.split('=').slice(1).join('=').trim());
        if (rhs === '{') {
          return `Creates constant object <code>${esc(varName)}</code> to group related configuration or structured fields together.`;
        }
        if (rhs === '[') {
          return `Creates constant array <code>${esc(varName)}</code> to hold an ordered list of items.`;
        }
        if (/\bawait\b/.test(rhs)) {
          return `Waits for the async operation <code>${esc(rhs.replace(/^await\s+/, ''))}</code> to resolve and binds the result to <code>${esc(varName)}</code>.`;
        }
        return `Binds read-only constant <code>${esc(varName)}</code> to <code>${esc(rhs || 'the computed value')}</code> so it cannot be accidentally reassigned.`;
      }
      if (/^let\s+([A-Za-z_$][\w$]*)(?:\s*:[^=]+)?\s*=/.test(trimmed)) {
        const varName = trimmed.match(/^let\s+([A-Za-z_$][\w$]*)/)?.[1] || 'variable';
        const rhs = stripTrail(trimmed.split('=').slice(1).join('=').trim());
        return `Declares mutable variable <code>${esc(varName)}</code> initialized to <code>${esc(rhs || 'undefined')}</code> because its value will be updated later in this scope.`;
      }

      // 7. Control Flow & Error Handling
      if (/^if\s*\(/.test(trimmed)) {
        const cond = trimmed.match(/^if\s*\((.+)\)\s*\{?/)?.[1] || 'condition';
        return `Guard/branch check: evaluates <code>${esc(cond)}</code> and runs this block only when truthy.`;
      }
      if (/^\}?\s*else\s+if\s*\(/.test(trimmed)) {
        const cond = trimmed.match(/else\s+if\s*\((.+)\)/)?.[1] || 'condition';
        return `Fallback branch: checks <code>${esc(cond)}</code> only if the preceding <code>if</code> condition evaluated to false.`;
      }
      if (/^\}?\s*else\b/.test(trimmed)) {
        return 'Default fallback branch: runs when none of the preceding <code>if</code> / <code>else if</code> conditions matched.';
      }
      if (/^for\s*\(/.test(trimmed)) {
        return `Loop: iterates over <code>${esc(trimmed.match(/^for\s*\((.+)\)/)?.[1] || 'each item')}</code> to process elements sequentially.`;
      }
      if (/^while\s*\(/.test(trimmed)) {
        const cond = trimmed.match(/^while\s*\((.+)\)/)?.[1] || 'condition';
        return `Loops repeatedly while <code>${esc(cond)}</code> remains truthy.`;
      }
      if (/^switch\s*\(/.test(trimmed)) {
        const target = trimmed.match(/^switch\s*\((.+)\)/)?.[1] || 'value';
        return `Dispatches execution based on the value of <code>${esc(target)}</code> across matching <code>case</code> branches.`;
      }
      if (/^case\s+/.test(trimmed)) {
        return `Handles the <code>${esc(trimmed.replace(/^case\s+|:\s*$/g, ''))}</code> branch inside the <code>switch</code> statement.`;
      }
      if (/^default\s*:/.test(trimmed)) {
        return 'Fallback <code>switch</code> branch executed when no explicit <code>case</code> matched.';
      }
      if (/^break\b/.test(trimmed)) return 'Exits the enclosing loop or <code>switch</code> branch immediately to prevent fall-through.';
      if (/^continue\b/.test(trimmed)) return 'Skips the remainder of this loop iteration and advances to the next item.';
      if (/^try\s*\{/.test(trimmed)) return 'Starts a guarded <code>try</code> block so runtime exceptions can be handled gracefully instead of crashing.';
      if (/^\}?\s*catch\s*\(/.test(trimmed)) return 'Catches any error thrown inside the <code>try</code> block so the function can recover or return a safe error.';
      if (/^\}?\s*finally\s*\{/.test(trimmed)) return 'Cleanup block: always executes after <code>try</code>/<code>catch</code> regardless of success or failure.';

      // 8. Spread Syntax (...expr) — context-aware!
      if (/^\.\.\.[A-Za-z_$][\w$.[\]()]*,?$/.test(trimmed)) {
        const target = stripTrail(trimmed.slice(3));
        if (ctx.container === 'array') {
          return `Spreads all elements of <code>${esc(target)}</code> into this new array so existing items are preserved without mutating <code>${esc(target)}</code>.`;
        }
        return `Shallow-copies every enumerable property from <code>${esc(target)}</code> into this new object so earlier defaults are preserved and later keys can override them without mutating <code>${esc(target)}</code>.`;
      }

      // 9. Object Literal Properties (key: value, 'Header': value, key: {, key: [)
      const propMatch = trimmed.match(/^(['"][^'"]+['"]|[A-Za-z_$][\w$]*)\s*:\s*(.+)$/);
      if (propMatch && !/^https?:/.test(trimmed)) {
        const rawKey = propMatch[1];
        const val = stripTrail(propMatch[2]);
        if (val === '{') {
          return `Defines nested object property <code>${esc(rawKey)}</code> so related sub-fields stay grouped and can be updated independently.`;
        }
        if (val === '[') {
          return `Defines array property <code>${esc(rawKey)}</code> to store a list of values or rules.`;
        }
        if (ctx.container === 'ts-type' || /^(string|number|boolean|unknown|any|void|null)\b/.test(val) || /\|/.test(val)) {
          return `Declares property <code>${esc(rawKey)}</code> with type <code>${esc(val)}</code> so TypeScript catches invalid values at compile time.`;
        }
        return `Sets property <code>${esc(rawKey)}</code> to <code>${esc(val)}</code> on the enclosing object.`;
      }

      // 10. Shorthand Object Property (e.g., `traceId,` or `status,` inside `{ ... }`)
      if (ctx.container === 'object' && /^[A-Za-z_$][\w$]*,?$/.test(trimmed)) {
        const key = stripTrail(trimmed);
        return `Uses <strong>ES6 property shorthand</strong> to include <code>${esc(key)}: ${esc(key)}</code> in the object, avoiding repetitive key/value typing.`;
      }

      // 11. Async / Array Higher-Order Methods
      if (/\bawait\b/.test(trimmed)) {
        return `Awaits <code>${esc(stripTrail(trimmed.replace(/^await\s+/, '')))}</code> inside the <code>async</code> function before continuing to the next line.`;
      }
      if (/\.map\s*\(/.test(trimmed)) return 'Transforms every item via <code>.map()</code> and returns a new array of equal length without mutating the source.';
      if (/\.filter\s*\(/.test(trimmed)) return 'Filters items with <code>.filter()</code>, returning a new array with only elements that pass the predicate.';
      if (/\.reduce\s*\(/.test(trimmed)) return 'Aggregates all items into a single value (sum, object, or lookup map) via <code>.reduce()</code>.';

      // 12. SQL Clauses (inside template literals or standalone)
      if (/^(SELECT|FROM|WHERE|JOIN|LEFT JOIN|INNER JOIN|GROUP BY|HAVING|ORDER BY|LIMIT|INSERT INTO|UPDATE|DELETE FROM|CREATE TABLE|VALUES|SET)\b/i.test(trimmed)) {
        const kw = trimmed.match(/^[A-Z]+(?:\s+[A-Z]+)?/i)?.[0].toUpperCase();
        const sqlHints = {
          SELECT: 'Specifies the exact columns to project from the database so no unnecessary fields are fetched.',
          FROM: 'Identifies the source table to query rows from.',
          WHERE: 'Filters rows on the database using indexed predicates before returning data to the application.',
          JOIN: 'Combines related rows from another table using a matching key.',
          'LEFT JOIN': 'Includes all rows from the left table and matching rows from the right table (or NULL if absent).',
          'INNER JOIN': 'Returns only rows that have matching keys in both tables.',
          'GROUP BY': 'Groups matching rows together so aggregate functions (COUNT, SUM, AVG) run per group.',
          HAVING: 'Filters aggregated groups after <code>GROUP BY</code> has been computed.',
          'ORDER BY': 'Sorts the result set deterministically (e.g., for cursor pagination or rankings).',
          LIMIT: 'Caps the maximum number of rows returned to protect memory and query latency.',
          'INSERT INTO': 'Inserts a new record into the target table.',
          UPDATE: 'Modifies existing rows in the target table.',
          'DELETE FROM': 'Removes matching rows from the target table.',
          'CREATE TABLE': 'Defines a new relational table schema with columns and constraints.',
          VALUES: 'Supplies the parameterized values to insert into the table.',
          SET: 'Specifies which columns and new values to apply during an update.'
        };
        return `SQL <code>${esc(kw)}</code> clause: ${sqlHints[kw] || 'Executes this relational query step.'}`;
      }

      // 13. Variable Reassignment (e.g. `cTime = Number(rawTs);`)
      if (/^[A-Za-z_$][\w$.]*\s*([+\-*/]?=)\s*/.test(trimmed) && !/===|!==|=>/.test(trimmed)) {
        const m = trimmed.match(/^([A-Za-z_$][\w$.]*)\s*([+\-*/]?=)\s*(.+)$/);
        if (m) {
          return `Updates <code>${esc(m[1])}</code> using <code>${esc(m[2])}</code> with <code>${esc(stripTrail(m[3]))}</code> so subsequent logic uses the new value.`;
        }
      }

      // 14. Method / Function Calls & Chained Calls (`.set(...)`, `.respond(...)`, `console.error(...)`, etc.)
      if (/^\.[A-Za-z_$][\w$]*\s*\(/.test(trimmed) || /^[A-Za-z_$][\w$.]*\s*\(/.test(trimmed)) {
        const callName = trimmed.match(/^(\.?[A-Za-z_$][\w$.]*)\s*\(/)?.[1] || 'call';
        if (/^console\.(log|warn|error|info)/.test(callName)) {
          return `Logs structured output via <code>${esc(callName)}</code> for runtime observability and debugging.`;
        }
        if (/^logger\./.test(callName)) {
          return `Emits a structured log event via <code>${esc(callName)}</code> so production monitoring can trace this request.`;
        }
        if (/\.set$/.test(callName)) {
          const firstArg = trimmed.match(/\(\s*(['"][^'"]+['"])/)?.[1];
          return firstArg
            ? `Sets <code>${esc(firstArg)}</code> via <code>${esc(callName)}()</code> to configure the header/key on this response or collection.`
            : `Calls <code>${esc(callName)}()</code> to store or update the specified key-value entry.`;
        }
        if (/\.(respond|json|send|end)$/.test(callName)) {
          return `Sends the HTTP response/payload via <code>${esc(callName)}()</code> back to the client.`;
        }
        if (/^(\.on|\.addEventListener)$/.test(callName) || /\.(on|addEventListener)$/.test(callName)) {
          const ev = trimmed.match(/\(\s*(['"][^'"]+['"])/)?.[1];
          return `Registers an event listener${ev ? ` for <code>${esc(ev)}</code>` : ''} so this handler runs automatically whenever that event fires.`;
        }
        return `Invokes <code>${esc(callName)}(...)</code> to perform this step using the supplied arguments.`;
      }

      // 15. Closing Braces / Brackets / Parens — context-aware!
      if (/^`[^`]*$/.test(trimmed) && !trimmed.startsWith('``')) {
        return `Closes the template literal (and passes <code>${esc(stripTrail(trimmed.slice(1)) || 'the built string')}</code> as arguments).`;
      }
      if (/^\}\s*[,;]?$/.test(trimmed)) {
        if (ctx.container === 'object') {
          return 'Closes this object literal so the completed key-value structure can be passed or returned.';
        }
        return 'Closes the current code block scope <code>{ ... }</code>.';
      }
      if (/^\]\.join\(/.test(trimmed)) {
        const sep = trimmed.match(/\.join\(([^)]+)\)/)?.[1] || "''";
        return `Closes the array of lines and joins them with <code>${esc(sep)}</code> into a single multi-line script/string.`;
      }
      if (/^\]\s*[);,]*$/.test(trimmed)) {
        return 'Closes the array literal (and enclosing call if present) after listing all elements.';
      }
      if (/^\)\s*\{$/.test(trimmed)) {
        return 'Closes the parameter/argument list and opens the function or block body <code>{</code>.';
      }
      if (/^\)\s*[;,]*$/.test(trimmed)) {
        return 'Closes the enclosing function call or grouped expression.';
      }
      if (/^\}\)\s*[;,]*$/.test(trimmed)) {
        return 'Closes the options/configuration object and finishes the enclosing function call.';
      }

      // 16. String / Quoted Line Entries (e.g., allowlist URLs or embedded Lua/SQL lines)
      if (/^['"`].*['"`],?$/.test(trimmed)) {
        const inner = stripTrail(trimmed).slice(1, -1);
        if (/^https?:\/\//.test(inner)) {
          return `Includes trusted origin <code>${esc(inner)}</code> in the configuration list.`;
        }
        if (ctx.container === 'array') {
          return `Appends line/entry <code>${esc(inner)}</code> to the enclosing array.`;
        }
        return `Evaluates string literal <code>${esc(trimmed)}</code>.`;
      }

      // 17. JSX / HTML Tags
      if (/^<\/?[A-Za-z][\w.-]*/.test(trimmed)) {
        const tag = trimmed.match(/^<\/?([A-Za-z][\w.-]*)/)?.[1] || 'element';
        return trimmed.startsWith('</')
          ? `Closes the <code>&lt;${esc(tag)}&gt;</code> UI element.`
          : `Renders the <code>&lt;${esc(tag)}&gt;</code> UI element/component with its props or attributes.`;
      }

      // 18. Specific token-aware fallback (never generic!)
      return `Evaluates expression <code>${esc(stripTrail(trimmed))}</code> in the current scope to produce or pass its value.`;
    }

    extractSyntaxGlossary(code) {
      const rules = [
        { test: /\bconst\b/, token: 'const', desc: 'Block-scoped variable binding that cannot be reassigned after initialization.' },
        { test: /\blet\b/, token: 'let', desc: 'Block-scoped variable binding that allows reassignment (e.g., running totals or loop counters).' },
        { test: /=>/, token: '=> (Arrow Function)', desc: 'Compact function syntax that also inherits <code>this</code> automatically from its enclosing scope.' },
        { test: /`[^`]*\$\{/, token: '`${...}` Template Literal', desc: 'Backtick string allowing embedded JavaScript expressions inside <code>${...}</code> without manual <code>+</code> concatenation.' },
        { test: /\.\.\./, token: '... (Spread / Rest)', desc: 'Expands an array or object into a shallow copy, or collects remaining arguments into an array.' },
        { test: /===|!==/, token: '=== / !==', desc: 'Strict equality / inequality checks both value and data type without implicit type coercion.' },
        { test: /\.map\s*\(/, token: 'Array.prototype.map()', desc: 'Immutably transforms each element of an array into a new array of equal length.' },
        { test: /\.filter\s*\(/, token: 'Array.prototype.filter()', desc: 'Returns a new array keeping only elements that pass a boolean test.' },
        { test: /\.reduce\s*\(/, token: 'Array.prototype.reduce()', desc: 'Folds an array down to a single accumulated value (number, object, or array).' },
        { test: /\basync\b|\bawait\b/, token: 'async / await', desc: 'Lets you write asynchronous Promise-based code in clean, top-to-bottom synchronous style.' },
        { test: /\btry\s*\{[\s\S]*\bcatch\b/, token: 'try { ... } catch (err)', desc: 'Safely intercepts runtime exceptions so one failure does not crash the whole application.' },
        { test: /\?\./, token: '?. (Optional Chaining)', desc: 'Safely reads nested properties and returns <code>undefined</code> instead of throwing if a parent is nullish.' },
        { test: /\?\?/, token: '?? (Nullish Coalescing)', desc: 'Provides a fallback value only when the left side is <code>null</code> or <code>undefined</code> (preserving <code>0</code> and <code>false</code>).' },
        { test: /\bnew\s+(Map|Set)\b/, token: 'new Map() / new Set()', desc: 'Built-in O(1) hash structures for unique collections (Set) or arbitrary key-value lookups (Map).' },
        { test: /\bJSON\.(parse|stringify)\b/, token: 'JSON.parse / stringify', desc: 'Converts between JSON text strings (for HTTP/storage) and live JavaScript objects.' }
      ];
      return rules.filter(r => r.test.test(code));
    }

    buildDetailedWalkthroughHtml(codeSnippet, existingWalkthrough) {
      const lines = String(codeSnippet || '').split('\n');
      const explainedLines = [];
      const containerStack = [];

      lines.forEach((rawLine, idx) => {
        const trimmed = rawLine.trim();
        if (!trimmed) return;

        // Pop container before explaining closing line if it starts with } or ]
        const startsClosingBrace = /^\}/.test(trimmed);
        const startsClosingBracket = /^\]/.test(trimmed);
        let activeContainer = containerStack[containerStack.length - 1] || 'block';
        if (startsClosingBrace || startsClosingBracket) {
          activeContainer = containerStack.pop() || activeContainer;
        }

        const desc = this.explainCodeLine(trimmed, { container: activeContainer });

        // Push new container if this line opens an unclosed {, [, or TS interface/type block
        const openBraces = (trimmed.match(/\{/g) || []).length;
        const closeBraces = (trimmed.match(/\}/g) || []).length;
        const netBraces = openBraces - (startsClosingBrace ? Math.max(0, closeBraces - 1) : closeBraces);
        if (netBraces > 0) {
          const isTsType = /^(export\s+)?(interface|type)\b/.test(trimmed);
          const isObjLiteral = /(return|=|:|,|\()\s*\{$/.test(trimmed) || /^\{$/.test(trimmed);
          containerStack.push(isTsType ? 'ts-type' : (isObjLiteral ? 'object' : 'block'));
        }

        const openBrackets = (trimmed.match(/\[/g) || []).length;
        const closeBrackets = (trimmed.match(/\]/g) || []).length;
        const netBrackets = openBrackets - (startsClosingBracket ? Math.max(0, closeBrackets - 1) : closeBrackets);
        if (netBrackets > 0 && /[\(=:,]\s*\[$/.test(trimmed)) {
          containerStack.push('array');
        }

        explainedLines.push(`
          <div class="walkthrough-line-item">
            <span class="walkthrough-line-num">Line ${idx + 1}</span>
            <div>
              <code class="walkthrough-line-code">${this.escapeHtml(trimmed)}</code>
              <div class="walkthrough-line-desc">${desc}</div>
            </div>
          </div>
        `);
      });

      const glossary = this.extractSyntaxGlossary(codeSnippet);
      const glossaryHtml = glossary.length > 0 ? `
        <h4 style="margin-top: 14px;">🧩 Syntax Used in This Code</h4>
        <div class="syntax-glossary-grid">
          ${glossary.map(g => `
            <div class="syntax-card">
              <div class="syntax-card-token">${g.token}</div>
              <div class="syntax-card-desc">${g.desc}</div>
            </div>
          `).join('')}
        </div>
      ` : '';

      return `
        <div class="walkthrough-summary-box">
          <strong>Summary:</strong> ${existingWalkthrough}
        </div>
        <h4>🪜 Line-by-Line Explanation</h4>
        <div class="walkthrough-lines-list">
          ${explainedLines.join('')}
        </div>
        ${glossaryHtml}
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
      this.syncArenaHash();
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
      if (solCode) solCode.innerHTML = this.highlightJsSyntax(ch.referenceSolution || '// Verified solution available upon request');

      // Restore User's Saved Code Draft or Clean Starter Skeleton
      const savedCode = currentUser ? window.LMSStorage.getUserCode(currentUser.id, ch.id) : null;
      const editor = document.getElementById('codeEditor');
      if (editor) {
        editor.value = savedCode !== null ? savedCode : (ch.starterCode || '// Write your solution here\n');
        this.syncEditorHighlight();
      }

      // Reset Output Consoles
      this.resetConsoleViews();
      this.renderSyllabus();
    }

    prevChallenge() {
      if (this.activeChallengeIndex > 0) {
        this.loadChallenge(this.activeChallengeIndex - 1);
        this.syncArenaHash();
      }
    }

    nextChallenge() {
      const track = this.getActiveTrack();
      if (track && this.activeChallengeIndex < track.challenges.length - 1) {
        this.loadChallenge(this.activeChallengeIndex + 1);
        this.syncArenaHash();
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
        this.syncEditorHighlight();
      }
    }

    copySolutionToEditor() {
      const ch = this.getActiveChallenge();
      if (!ch || !ch.referenceSolution) return;
      const editor = document.getElementById('codeEditor');
      if (editor) {
        editor.value = ch.referenceSolution;
        this.syncEditorHighlight();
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
        codeEl.innerHTML = this.highlightJsSyntax(ch.referenceSolution || '// Verified solution available upon request');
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

    saveActiveEditorDraft(editor) {
      const ch = this.getActiveChallenge();
      if (!ch) return;
      const currentUser = window.LMSStorage.getCurrentUser();
      if (currentUser) window.LMSStorage.saveUserCode(currentUser.id, ch.id, editor.value);
    }

    applyEditorMutation(editor, nextValue, selStart, selEnd = selStart) {
      const scrollTop = editor.scrollTop;
      const scrollLeft = editor.scrollLeft;
      editor.value = nextValue;
      editor.selectionStart = selStart;
      editor.selectionEnd = selEnd;
      editor.scrollTop = scrollTop;
      editor.scrollLeft = scrollLeft;
      this.syncEditorHighlight();
      this.saveActiveEditorDraft(editor);
    }

    setupEditorKeybindings() {
      const editor = document.getElementById('codeEditor');
      if (!editor) return;

      // Auto-save & live VS Code syntax highlight on input
      editor.addEventListener('input', () => {
        this.syncEditorHighlight();
        this.saveActiveEditorDraft(editor);
      });

      editor.addEventListener('scroll', () => {
        const hl = document.getElementById('codeEditorHighlight');
        if (hl) {
          hl.scrollTop = editor.scrollTop;
          hl.scrollLeft = editor.scrollLeft;
        }
      });

      const PAIRS = {
        '{': '}',
        '(': ')',
        '[': ']',
        '"': '"',
        "'": "'",
        '`': '`'
      };
      const CLOSERS = new Set(['}', ')', ']', '"', "'", '`']);
      const BRACKET_PAIRS = new Set(['{}', '()', '[]']);

      editor.addEventListener('keydown', (e) => {
        const value = editor.value;
        const start = editor.selectionStart;
        const end = editor.selectionEnd;

        // Run sample tests (Ctrl/Cmd + Enter)
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          this.executeCodeAndTest(false);
          return;
        }

        // Toggle line comment (Ctrl/Cmd + /)
        if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key === '/') {
          e.preventDefault();
          const lineStart = value.lastIndexOf('\n', start - 1) + 1;
          const rawLineEnd = value.indexOf('\n', end);
          const lineEnd = rawLineEnd === -1 ? value.length : rawLineEnd;
          const block = value.slice(lineStart, lineEnd);
          const lines = block.split('\n');
          const allCommented = lines.every(l => l.trim() === '' || /^\s*\/\//.test(l));

          let deltaStart = 0;
          let deltaTotal = 0;
          const updatedLines = lines.map((line, idx) => {
            if (allCommented) {
              const match = line.match(/^(\s*)\/\/\s?/);
              if (!match) return line;
              const removed = match[0].length - match[1].length;
              if (idx === 0) deltaStart = -removed;
              deltaTotal -= removed;
              return match[1] + line.slice(match[0].length);
            } else {
              if (line.trim() === '') return line;
              if (idx === 0) deltaStart = 3;
              deltaTotal += 3;
              return line.replace(/^(\s*)/, '$1// ');
            }
          });

          const nextValue = value.slice(0, lineStart) + updatedLines.join('\n') + value.slice(lineEnd);
          const nextStart = Math.max(lineStart, start + deltaStart);
          const nextEnd = Math.max(nextStart, end + deltaTotal);
          this.applyEditorMutation(editor, nextValue, nextStart, nextEnd);
          return;
        }

        // Skip further custom handling when modifier shortcuts are pressed
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        // Tab / Shift+Tab indentation (single cursor or multi-line selection)
        if (e.key === 'Tab') {
          e.preventDefault();
          const selected = value.slice(start, end);
          if (start === end && !e.shiftKey) {
            const nextValue = value.slice(0, start) + '  ' + value.slice(end);
            this.applyEditorMutation(editor, nextValue, start + 2);
            return;
          }

          const lineStart = value.lastIndexOf('\n', start - 1) + 1;
          const rawLineEnd = value.indexOf('\n', end);
          const lineEnd = rawLineEnd === -1 ? value.length : rawLineEnd;
          const block = value.slice(lineStart, lineEnd);
          const lines = block.split('\n');

          let deltaFirst = 0;
          let deltaTotal = 0;
          const updatedLines = lines.map((line, idx) => {
            if (e.shiftKey) {
              const m = line.match(/^ {1,2}|\t/);
              if (!m) return line;
              const removed = m[0].length;
              if (idx === 0) deltaFirst = -removed;
              deltaTotal -= removed;
              return line.slice(removed);
            } else {
              if (idx === 0) deltaFirst = 2;
              deltaTotal += 2;
              return '  ' + line;
            }
          });

          const nextValue = value.slice(0, lineStart) + updatedLines.join('\n') + value.slice(lineEnd);
          const nextStart = Math.max(lineStart, start + deltaFirst);
          const nextEnd = selected.includes('\n') || e.shiftKey
            ? Math.max(nextStart, end + deltaTotal)
            : nextStart;
          this.applyEditorMutation(editor, nextValue, nextStart, nextEnd);
          return;
        }

        // Smart Enter: auto-expand pairs ({}|) and preserve/increase indentation
        if (e.key === 'Enter') {
          e.preventDefault();
          const lineStart = value.lastIndexOf('\n', start - 1) + 1;
          const currentLineBefore = value.slice(lineStart, start);
          const indentMatch = currentLineBefore.match(/^[ \t]*/);
          const baseIndent = indentMatch ? indentMatch[0] : '';
          const prevChar = start > 0 ? value[start - 1] : '';
          const nextChar = end < value.length ? value[end] : '';

          if (start === end && BRACKET_PAIRS.has(prevChar + nextChar)) {
            const innerIndent = baseIndent + '  ';
            const insert = '\n' + innerIndent + '\n' + baseIndent;
            const nextValue = value.slice(0, start) + insert + value.slice(end);
            const cursorPos = start + 1 + innerIndent.length;
            this.applyEditorMutation(editor, nextValue, cursorPos);
            return;
          }

          const trimmedBefore = currentLineBefore.trimEnd();
          const lastNonSpace = trimmedBefore ? trimmedBefore[trimmedBefore.length - 1] : '';
          const nextIndent = (lastNonSpace === '{' || lastNonSpace === '(' || lastNonSpace === '[')
            ? baseIndent + '  '
            : baseIndent;
          const nextValue = value.slice(0, start) + '\n' + nextIndent + value.slice(end);
          this.applyEditorMutation(editor, nextValue, start + 1 + nextIndent.length);
          return;
        }

        // Backspace: delete matching empty pair ({}| -> |)
        if (e.key === 'Backspace' && start === end && start > 0) {
          const prevChar = value[start - 1];
          const nextChar = value[start];
          if (PAIRS[prevChar] && PAIRS[prevChar] === nextChar) {
            e.preventDefault();
            const nextValue = value.slice(0, start - 1) + value.slice(start + 1);
            this.applyEditorMutation(editor, nextValue, start - 1);
            return;
          }
        }

        // Skip over closing bracket/quote if already right after cursor
        if (start === end && CLOSERS.has(e.key) && value[start] === e.key) {
          e.preventDefault();
          editor.selectionStart = editor.selectionEnd = start + 1;
          return;
        }

        // Auto-close pairs ({}, (), [], "", '', ``), or wrap selected text
        if (PAIRS[e.key]) {
          const openChar = e.key;
          const closeChar = PAIRS[openChar];
          const nextChar = value[end] || '';
          const prevChar = start > 0 ? value[start - 1] : '';

          // Avoid auto-closing quotes immediately after an identifier character (e.g. don't)
          if ((openChar === "'" || openChar === '"' || openChar === '`') && start === end && /[A-Za-z0-9_$]/.test(prevChar)) {
            return;
          }

          // Only auto-close on empty selection if next char is whitespace, empty, or a closer/delimiter
          if (start === end && nextChar && !/[\s)\]},;:]/.test(nextChar)) {
            return;
          }

          e.preventDefault();
          const selected = value.slice(start, end);
          const nextValue = value.slice(0, start) + openChar + selected + closeChar + value.slice(end);
          if (start === end) {
            this.applyEditorMutation(editor, nextValue, start + 1);
          } else {
            this.applyEditorMutation(editor, nextValue, start + 1, end + 1);
          }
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

      // Intercept console methods
      const originalConsoleLog = console.log;
      const originalConsoleInfo = console.info;
      const originalConsoleWarn = console.warn;
      const originalConsoleError = console.error;
      const logs = [];
      const formatArg = (a) => {
        if (typeof a === 'string') return a;
        try { return JSON.stringify(a); } catch (_) { return String(a); }
      };

      console.log = (...args) => {
        logs.push({ type: 'log', message: args.map(formatArg).join(' ') });
        originalConsoleLog.apply(console, args);
      };
      console.info = (...args) => {
        logs.push({ type: 'log', message: args.map(formatArg).join(' ') });
        originalConsoleInfo.apply(console, args);
      };
      console.warn = (...args) => {
        logs.push({ type: 'warn', message: args.map(formatArg).join(' ') });
        originalConsoleWarn.apply(console, args);
      };
      console.error = (...args) => {
        logs.push({ type: 'error', message: args.map(formatArg).join(' ') });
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

          if (error) {
            logs.push({ type: 'error', message: `[Test #${index + 1}] ${ch.functionName}() threw: ${error}` });
          } else {
            logs.push({ type: 'log', message: `[Test #${index + 1}] ${ch.functionName}(...) => ${formatArg(actual)} (${durationMs}ms)` });
          }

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
        logs.push({ type: 'error', message: `[Compile/Runtime Error] ${compileErr.message}` });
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
        console.info = originalConsoleInfo;
        console.warn = originalConsoleWarn;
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

      this.renderTestResults(results, allPassed, !runAll);
      this.renderConsoleLogs(logs);
      this.switchConsoleTab('results');

      if (allPassed && runAll) {
        this.openCompletionModal(results.length);
      }
    }

    renderTestResults(results, allPassed, isSampleRun = false) {
      const container = document.getElementById('console-results');
      const badge = document.getElementById('tests-passed-badge');
      if (!container || !badge) return;

      const passedCount = results.filter(r => r.passed).length;
      badge.innerText = `${passedCount}/${results.length}`;

      const summaryTitle = allPassed
        ? (isSampleRun ? '✅ Sample Test Passed!' : '🎉 All Test Cases Passed Successfully!')
        : `⚠️ ${results.length - passedCount} of ${results.length} Test Cases Failed`;
      const summarySubtitle = allPassed
        ? (isSampleRun ? 'Click "Submit & Test All" to run the full test suite and complete this unit.' : 'Unit Mastered · Progress Saved · Ready for next unit.')
        : 'Review assertion failures below and refine your logic.';

      container.innerHTML = `
        <div class="test-results-summary ${allPassed ? 'summary-passed' : 'summary-failed'}">
          <div style="font-weight: 800; font-size: 13px;">
            ${summaryTitle}
          </div>
          <div style="font-size: 11.5px; opacity: 0.9; margin-top: 2px;">
            ${summarySubtitle}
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

      const recapBadgeEl = document.getElementById('recap-count-badge');
      if (recapBadgeEl) {
        const trackEntriesForCount = Object.values(window.TRACKS_REGISTRY || {});
        const allSolvedTotal = trackEntriesForCount.reduce((sum, t) => {
          const p = window.LMSStorage.getUserProgress(currentUser.id, t.id);
          return sum + ((p && Array.isArray(p.solvedIds)) ? p.solvedIds.length : 0);
        }, 0);
        recapBadgeEl.innerText = `${allSolvedTotal}`;
      }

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

    highlightJsSyntax(code) {
      const src = String(code || '');
      const tokenRegex = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(`(?:\\[\s\S]|[^`\\])*`|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*')|\b(function|const|let|var|return|if|else|for|while|switch|case|break|continue|try|catch|finally|throw|new|async|await|import|export|from|default|class|extends|typeof|instanceof|in|of)\b|\b(true|false|null|undefined|NaN|Infinity|this)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()/g;

      let out = '';
      let lastIndex = 0;
      let match;

      while ((match = tokenRegex.exec(src)) !== null) {
        if (match.index > lastIndex) {
          out += this.escapeHtml(src.slice(lastIndex, match.index));
        }
        const raw = match[0];
        let cls = '';
        if (match[1]) cls = 'tok-comment';
        else if (match[2]) cls = 'tok-string';
        else if (match[3]) cls = 'tok-keyword';
        else if (match[4]) cls = 'tok-literal';
        else if (match[5]) cls = 'tok-number';
        else if (match[6]) cls = 'tok-function';

        out += `<span class="${cls}">${this.escapeHtml(raw)}</span>`;
        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < src.length) {
        out += this.escapeHtml(src.slice(lastIndex));
      }
      return out + '\n';
    }

    syncEditorHighlight() {
      const editor = document.getElementById('codeEditor');
      const hl = document.getElementById('codeEditorHighlight');
      if (!editor || !hl) return;
      const codeEl = hl.querySelector('code') || hl;
      codeEl.innerHTML = this.highlightJsSyntax(editor.value);
      hl.scrollTop = editor.scrollTop;
      hl.scrollLeft = editor.scrollLeft;
    }

    getNextTrackMeta() {
      const keys = Object.keys(window.TRACKS_REGISTRY || {});
      const idx = keys.indexOf(this.activeTrackId);
      if (idx >= 0 && idx < keys.length - 1) {
        return window.TRACKS_REGISTRY[keys[idx + 1]];
      }
      return null;
    }

    goToNextTrack() {
      this.closeCompletionModal();
      const next = this.getNextTrackMeta();
      if (next) {
        this.switchTrack(next.id);
      }
    }

    goToNextUnitSlides() {
      this.closeCompletionModal();
      const track = this.getActiveTrack();
      if (track && this.activeChallengeIndex < track.challenges.length - 1) {
        this.openUnitSlides(this.activeChallengeIndex + 1);
      }
    }

    openCompletionModal(passedCount) {
      const modal = document.getElementById('lms-completion-modal');
      const heading = document.getElementById('completion-modal-heading');
      const sub = document.getElementById('completion-modal-sub');
      const body = document.getElementById('completion-modal-body');
      const footer = document.getElementById('completion-modal-footer');
      if (!modal || !body || !footer) return;

      const ch = this.getActiveChallenge();
      const track = this.getActiveTrack();
      const nextTrack = this.getNextTrackMeta();
      const currentUser = window.LMSStorage.getCurrentUser();
      const userProg = currentUser ? window.LMSStorage.getUserProgress(currentUser.id, this.activeTrackId) : { solvedIds: [] };
      const solvedInTrack = (userProg.solvedIds || []).length;
      const totalInTrack = track && track.challenges ? track.challenges.length : 50;
      const hasNextUnit = track && this.activeChallengeIndex < totalInTrack - 1;
      const isTrackFinished = !hasNextUnit;

      if (heading) {
        heading.textContent = isTrackFinished ? '🏆 Track Completed!' : '🎉 Unit Mastered!';
      }
      if (sub) {
        sub.textContent = `${passedCount}/${passedCount} Test Cases Passed • Progress Saved`;
      }

      const eta = currentUser && window.LMSStorage.getUserGoalETA
        ? window.LMSStorage.getUserGoalETA(currentUser.id, Object.keys(window.TRACKS_REGISTRY || {}).length * 50 || 350)
        : null;

      body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div style="font-size: 15px; font-weight: 800; color: #0F172A;">
            ${this.escapeHtml(ch ? ch.title : 'Challenge Completed')}
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div style="background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 700; color: #059669; text-transform: uppercase;">Track Progress</div>
              <div style="font-size: 20px; font-weight: 800; color: #065F46; margin-top: 2px;">${solvedInTrack} / ${totalInTrack}</div>
            </div>
            <div style="background: #EEF2FF; border: 1px solid #C7D2FE; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 700; color: #4F46E5; text-transform: uppercase;">Goal ETA</div>
              <div style="font-size: 15px; font-weight: 800; color: #1E1B4B; margin-top: 4px;">📅 ${eta ? eta.etaDateStr : 'Updated'}</div>
            </div>
          </div>
        </div>
      `;

      footer.innerHTML = `
        <button class="btn-secondary" onclick="window.LMSCore.closeCompletionModal()">Stay Here</button>
        ${nextTrack ? `
          <button class="${isTrackFinished ? 'btn-primary' : 'btn-secondary'}" onclick="window.LMSCore.goToNextTrack()">
            🚀 Go to ${this.escapeHtml(nextTrack.name)} →
          </button>
        ` : ''}
        ${hasNextUnit ? `
          <button class="btn-primary" onclick="window.LMSCore.goToNextUnitSlides()">
            Next Unit (Unit ${this.activeChallengeIndex + 2}) →
          </button>
        ` : ''}
      `;

      modal.style.display = 'flex';
    }

    closeCompletionModal() {
      const modal = document.getElementById('lms-completion-modal');
      if (modal) modal.style.display = 'none';
    }

    // --- Completed Units Quick Recap ---
    setRecapTrackFilter(trackId) {
      this.recapTrackFilter = trackId || 'all';
      this.renderCompletedRecap();
    }

    setRecapSearch(query) {
      this.recapSearchQuery = String(query || '').trim().toLowerCase();
      this.renderCompletedRecap();
    }

    openUnitFromRecap(trackId, unit1Based, mode = 'practice') {
      if (typeof window.switchMainView === 'function') {
        window.switchMainView('view-arena', true);
      }
      if (this.activeTrackId === trackId) {
        this.loadChallenge(unit1Based - 1, false);
        if (mode === 'practice') this.enterCodingMode();
        else this.exitCodingMode();
        this.syncArenaHash();
      } else {
        this._pendingRoute = { trackId, unit1Based, mode, slide1Based: 1 };
        this.switchTrack(trackId);
      }
    }

    stripHtmlToSummary(html, maxLen = 190) {
      const tmp = document.createElement('div');
      tmp.innerHTML = String(html || '');
      const text = (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
      if (!text) return '';
      return text.length > maxLen ? text.slice(0, maxLen).trim() + '…' : text;
    }

    renderCompletedRecap() {
      const filtersEl = document.getElementById('recap-track-filters');
      const gridEl = document.getElementById('recap-cards-grid');
      const subtitleEl = document.getElementById('recap-hero-subtitle');
      if (!gridEl) return;

      const currentUser = window.LMSStorage.getCurrentUser();
      const tracks = Object.values(window.TRACKS_REGISTRY || {});
      const allCompleted = [];
      const trackCounts = {};

      tracks.forEach((tMeta) => {
        const trackData = (window.TRACK_DATA && window.TRACK_DATA[tMeta.id]) || null;
        const progress = currentUser ? window.LMSStorage.getUserProgress(currentUser.id, tMeta.id) : { solvedIds: [] };
        const solvedSet = new Set((progress && Array.isArray(progress.solvedIds)) ? progress.solvedIds : []);
        trackCounts[tMeta.id] = 0;

        if (!trackData || !Array.isArray(trackData.challenges)) return;
        trackData.challenges.forEach((ch, idx) => {
          if (!solvedSet.has(ch.id)) return;
          trackCounts[tMeta.id]++;
          const savedCode = currentUser ? window.LMSStorage.getUserCode(currentUser.id, ch.id) : null;
          allCompleted.push({
            trackId: tMeta.id,
            trackName: tMeta.name,
            trackIcon: tMeta.icon || '📘',
            unitNumber: idx + 1,
            ch,
            codeSnippet: savedCode || ch.referenceSolution || ch.starterCode || ''
          });
        });
      });

      const badgeEl = document.getElementById('recap-count-badge');
      if (badgeEl) badgeEl.innerText = `${allCompleted.length}`;

      if (subtitleEl) {
        subtitleEl.textContent = allCompleted.length > 0
          ? `${allCompleted.length} completed unit${allCompleted.length === 1 ? '' : 's'} ready for fast revision before coding or interviews.`
          : 'Complete any unit in Code Arena to build your personal quick-recap sheet.';
      }

      const activeFilter = this.recapTrackFilter || 'all';
      if (filtersEl) {
        filtersEl.innerHTML = [
          `<button class="recap-filter-pill ${activeFilter === 'all' ? 'active' : ''}" onclick="window.LMSCore.setRecapTrackFilter('all')">All Completed (${allCompleted.length})</button>`,
          ...tracks.map(t => {
            const count = trackCounts[t.id] || 0;
            return `<button class="recap-filter-pill ${activeFilter === t.id ? 'active' : ''}" onclick="window.LMSCore.setRecapTrackFilter('${t.id}')">${t.icon || '📘'} ${this.escapeHtml(t.name)} (${count})</button>`;
          })
        ].join('');
      }

      const q = this.recapSearchQuery || '';
      const filtered = allCompleted.filter((item) => {
        if (activeFilter !== 'all' && item.trackId !== activeFilter) return false;
        if (!q) return true;
        const hay = `${item.ch.title || ''} ${item.ch.functionName || ''} ${item.ch.id || ''} ${item.trackName || ''} ${this.stripHtmlToSummary(item.ch.conceptExplanation, 400)}`.toLowerCase();
        return hay.includes(q);
      });

      if (allCompleted.length === 0) {
        gridEl.innerHTML = `
          <div class="recap-empty-state">
            <div style="font-size: 36px; margin-bottom: 8px;">📝</div>
            <h3 style="margin: 0 0 6px 0;">No Completed Units Yet</h3>
            <p style="margin: 0 0 14px 0; color: #64748B; font-size: 13px;">
              Solve your first unit in the Code Arena using <strong>Submit &amp; Test All</strong> and it will appear here automatically with a concise concept recap, interview takeaway, and your code.
            </p>
            <button class="btn-primary" onclick="switchMainView('view-arena')">Open Code Arena →</button>
          </div>
        `;
        return;
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div class="recap-empty-state">
            <h3 style="margin: 0 0 6px 0;">No Matching Completed Units</h3>
            <p style="margin: 0; color: #64748B; font-size: 13px;">Try clearing your search or switching the track filter above.</p>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = filtered.map((item) => {
        const ch = item.ch;
        const conceptSummary = this.stripHtmlToSummary(ch.conceptExplanation || ch.problemStatement, 210)
          || 'Core enterprise engineering pattern mastered in this unit.';
        const iq = (Array.isArray(ch.interviewQuestions) && ch.interviewQuestions[0]) || ch.interviewQuestion || null;
        const interviewTakeaway = iq ? this.stripHtmlToSummary(iq.modelAnswer || iq.question, 170) : '';
        const mendixBridge = ch.mendixRosetta && ch.mendixRosetta.mentalBridge
          ? this.stripHtmlToSummary(ch.mendixRosetta.mentalBridge, 150)
          : '';

        return `
          <article class="recap-card">
            <div class="recap-card-top">
              <span class="recap-track-tag">${item.trackIcon} ${this.escapeHtml(item.trackName)} · Unit ${item.unitNumber}</span>
              <span class="recap-diff-tag">${this.escapeHtml(ch.difficulty || 'Completed')}</span>
            </div>
            <h3 class="recap-card-title">${this.escapeHtml(ch.title || ch.id)}</h3>
            ${ch.functionName ? `<div class="recap-fn-sig"><code>${this.escapeHtml(ch.functionName)}()</code></div>` : ''}
            <p class="recap-card-summary">${this.escapeHtml(conceptSummary)}</p>
            ${mendixBridge ? `<div class="recap-callout"><strong>🔷 Mendix Bridge:</strong> ${this.escapeHtml(mendixBridge)}</div>` : ''}
            ${interviewTakeaway ? `<div class="recap-callout"><strong>🎙️ Interview Key:</strong> ${this.escapeHtml(interviewTakeaway)}</div>` : ''}
            <details class="recap-code-details">
              <summary>View Saved / Reference Code</summary>
              <pre><code>${this.highlightJsSyntax(item.codeSnippet)}</code></pre>
            </details>
            <div class="recap-card-actions">
              <button class="btn-secondary" onclick="window.LMSCore.openUnitFromRecap('${item.trackId}', ${item.unitNumber}, 'concept')">Review Slides</button>
              <button class="btn-primary" onclick="window.LMSCore.openUnitFromRecap('${item.trackId}', ${item.unitNumber}, 'practice')">Open in Editor →</button>
            </div>
          </article>
        `;
      }).join('');
    }
  }

  // Export singleton to global scope
  window.LMSCore = new LMSCoreEngine();
})(window);
