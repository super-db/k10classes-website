(function () {
  const SECTORS = window.KBC_SECTORS || [];
  const QUESTIONS = window.KBC_QUESTIONS || [];
  const ADMIN_PASS = "DEV@K10";

  // ==================== WEB AUDIO SFX & KBC MUSIC ENGINE ====================
  class SoundEngine {
    constructor() {
      this.enabled = true;
      this.musicEnabled = false;
      this.musicInterval = null;
      this.musicStep = 0;
      this.ctx = null;
      this.customAudio = {};
      this._loadDefaultKbcAudio();
    }

    _loadDefaultKbcAudio() {
      const defaults = {
        theme: "./audio/theme.mp3",
        question: "./audio/question.mp3",
        tick: "./audio/tick.mp3",
        lock: "./audio/lock.mp3",
        correct: "./audio/correct.mp3",
        wrong: "./audio/wrong.mp3"
      };
      Object.entries(defaults).forEach(([key, src]) => {
        const audio = new Audio(src);
        audio.preload = "auto";
        if (key === "theme" || key === "tick") audio.loop = true;
        if (key === "theme") audio.volume = 0.45;
        if (key === "tick") audio.volume = 0.65;
        this.customAudio[key] = audio;
      });
    }

    setCustomAudio(key, file) {
      if (!file) return;
      if (this.customAudio[key]) this.customAudio[key].pause();
      const audio = new Audio(URL.createObjectURL(file));
      if (key === "theme" || key === "tick") audio.loop = true;
      this.customAudio[key] = audio;
    }

    _stopCues() {
      ["question", "lock", "correct", "wrong"].forEach((k) => {
        if (this.customAudio[k]) {
          this.customAudio[k].pause();
          this.customAudio[k].currentTime = 0;
        }
      });
    }

    _playCustom(key) {
      if (!this.enabled || !this.customAudio[key]) return false;
      if (key !== "theme" && key !== "tick") this._stopCues();
      const audio = this.customAudio[key];
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return true;
    }

    startTickLoop() {
      if (!this.enabled || !this.customAudio.tick) return;
      const tick = this.customAudio.tick;
      tick.currentTime = 0;
      tick.play().catch(() => {});
    }

    pauseTickLoop() {
      if (this.customAudio.tick) this.customAudio.tick.pause();
    }

    resumeTickLoop() {
      if (this.enabled && this.customAudio.tick) this.customAudio.tick.play().catch(() => {});
    }

    stopTickLoop() {
      if (this.customAudio.tick) {
        this.customAudio.tick.pause();
        this.customAudio.tick.currentTime = 0;
      }
    }

    _getCtx() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    playTone(freq, duration = 0.18, type = "sine", volume = 0.12, delay = 0) {
      if (!this.enabled) return;
      const ctx = this._getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    startThemeMusic() {
      this.stopThemeMusic();
      this.musicEnabled = true;
      if (this._playCustom("theme")) return;
      const motif = [
        { f: 146.83, d: 0.35, t: "sawtooth", v: 0.05 },
        { f: 220.0, d: 0.25, t: "triangle", v: 0.06 },
        { f: 233.08, d: 0.25, t: "triangle", v: 0.06 },
        { f: 220.0, d: 0.35, t: "triangle", v: 0.06 }
      ];
      this.musicStep = 0;
      const playStep = () => {
        if (!this.musicEnabled || !this.enabled) return;
        const note = motif[this.musicStep % motif.length];
        this.playTone(note.f, note.d, note.t, note.v, 0);
        this.musicStep++;
      };
      playStep();
      this.musicInterval = setInterval(playStep, 420);
    }

    stopThemeMusic() {
      this.musicEnabled = false;
      if (this.customAudio.theme) {
        this.customAudio.theme.pause();
        this.customAudio.theme.currentTime = 0;
      }
      if (this.musicInterval) {
        clearInterval(this.musicInterval);
        this.musicInterval = null;
      }
    }

    playQuestionStart() {
      if (this._playCustom("question")) return;
      this.playTone(146.83, 0.45, "sawtooth", 0.06, 0);
      this.playTone(220.0, 0.45, "triangle", 0.09, 0.05);
    }

    playGiveOptions() {
      this.playTone(440, 0.14, "sine", 0.1, 0);
      this.playTone(554.37, 0.14, "sine", 0.1, 0.08);
      this.playTone(659.25, 0.25, "sine", 0.12, 0.16);
    }

    playLock() {
      if (this._playCustom("lock")) return;
      this.playTone(146.83, 0.35, "triangle", 0.12, 0);
      this.playTone(440.0, 0.3, "triangle", 0.1, 0.14);
    }

    playCorrect() {
      if (this._playCustom("correct")) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this.playTone(n, 0.32, "triangle", 0.14, i * 0.09));
    }

    playWrong() {
      if (this._playCustom("wrong")) return;
      this.playTone(220, 0.28, "sawtooth", 0.09, 0);
      this.playTone(174.61, 0.42, "sawtooth", 0.09, 0.18);
    }
  }

  const sfx = new SoundEngine();

  const FOUNDATION_26_STUDENTS = [
    "Anushka Bora", "Arnab Dey", "Arnab Goswami", "Asthanandini Hazarika",
    "Bhaskar Deori", "Chirag Biswash", "Dhrishni Lekharu", "Ipshita Sonowal",
    "Kanishk Gupta", "kuwali Gogoi", "Manish Pandit", "Priyanka Upadhayay",
    "Puja Hazarika", "Rajdeep Saha", "Ruqayah Hussain", "Subham Saha", "Tejash Gupta"
  ];

  // ==================== APPLICATION STATE ====================
  const state = {
    isTeacher: false, // Default: Student Mode (Solo Test)
    playMode: "group", // Teacher sub-mode: "group" | "student"
    selectedSectors: new Set(SECTORS.map((s) => s.id)),
    groups: [
      { id: 1, name: "Group A", score: 0 },
      { id: 2, name: "Group B", score: 0 },
      { id: 3, name: "Group C", score: 0 },
      { id: 4, name: "Group D", score: 0 }
    ],
    students: FOUNDATION_26_STUDENTS.map((name, i) => ({
      id: 101 + i,
      name,
      score: 0,
      selected: true
    })),
    soloPlayer: { id: 999, name: FOUNDATION_26_STUDENTS[0], score: 0 },
    questionOrder: "ordered", // "ordered" (chapter by chapter) | "shuffled" (mixed)
    roundNumber: 1,
    answeredThisRound: new Set(),
    activeParticipantId: 1,
    timerDuration: 45,
    timerRemaining: 45,
    timerPaused: false,
    timerInterval: null,
    deck: [],
    currentIndex: 0,
    questionStates: {}
  };

  // ==================== DOM ELEMENTS ====================
  const screens = {
    lobby: document.getElementById("lobby-screen"),
    quiz: document.getElementById("quiz-screen"),
    results: document.getElementById("results-screen")
  };

  const accessModePill = document.getElementById("access-mode-pill");
  const teacherAuthBtn = document.getElementById("teacher-auth-btn");
  const teacherModal = document.getElementById("teacher-modal");
  const closeTeacherModalBtn = document.getElementById("close-teacher-modal");
  const teacherPasswordInput = document.getElementById("teacher-password-input");
  const teacherLoginError = document.getElementById("teacher-login-error");
  const teacherLoginSubmitBtn = document.getElementById("teacher-login-submit");

  const soloLobbyPanel = document.getElementById("solo-lobby-panel");
  const teacherLobbyPanel = document.getElementById("teacher-lobby-panel");
  const soloStudentSelect = document.getElementById("solo-student-select");
  const soloCustomName = document.getElementById("solo-custom-name");
  const soloTimerSelect = document.getElementById("solo-timer-select");
  const orderChapterBtn = document.getElementById("order-chapter-btn");
  const orderShuffleBtn = document.getElementById("order-shuffle-btn");
  const teacherStudentBar = document.getElementById("teacher-student-bar");
  const activeStudentPill = document.getElementById("active-student-pill");
  const stageStudentDropdown = document.getElementById("stage-student-dropdown");
  const stageStudentDropdownBtn = document.getElementById("stage-student-dropdown-btn");
  const stageStudentDropdownLabel = document.getElementById("stage-student-dropdown-label");
  const stageStudentDropdownMenu = document.getElementById("stage-student-dropdown-menu");
  const roundProgressLabel = document.getElementById("round-progress-label");
  const stageStudentList = document.getElementById("stage-student-list");
  const roundCompleteBanner = document.getElementById("round-complete-banner");
  const roundCompleteText = document.getElementById("round-complete-text");
  const startNextRoundBtn = document.getElementById("start-next-round-btn");

  const sectorSelectorEl = document.getElementById("sector-selector");
  const selectAllSectorsBtn = document.getElementById("select-all-sectors");
  const modeGroupBtn = document.getElementById("mode-group-btn");
  const modeStudentBtn = document.getElementById("mode-student-btn");
  const groupModePanel = document.getElementById("group-mode-panel");
  const studentModePanel = document.getElementById("student-mode-panel");

  const groupsSetupListEl = document.getElementById("groups-setup-list");
  const addGroupBtn = document.getElementById("add-group-btn");

  const fetchK10Btn = document.getElementById("fetch-k10-btn");
  const loadSampleStudentsBtn = document.getElementById("load-sample-students-btn");
  const fetchStatusMsg = document.getElementById("fetch-status-msg");
  const studentPasteInput = document.getElementById("student-paste-input");
  const importStudentsBtn = document.getElementById("import-students-btn");
  const studentCountEl = document.getElementById("student-count");
  const studentDropdownEl = document.getElementById("student-dropdown");
  const studentDropdownBtn = document.getElementById("student-dropdown-btn");
  const studentDropdownMenu = document.getElementById("student-dropdown-menu");
  const studentDropdownLabel = document.getElementById("student-dropdown-label");
  const selectAllStudentsBtn = document.getElementById("select-all-students-btn");
  const clearAllStudentsBtn = document.getElementById("clear-all-students-btn");
  const studentCheckboxList = document.getElementById("student-checkbox-list");
  const studentsSetupListEl = document.getElementById("students-setup-list");
  const addStudentBtn = document.getElementById("add-student-btn");

  const timerSelectEl = document.getElementById("timer-select");
  const startQuizBtn = document.getElementById("start-quiz-btn");

  const currentSectorLabelEl = document.getElementById("current-sector-label");
  const pointsModeBadgeEl = document.getElementById("points-mode-badge");
  const pointsModeTextEl = document.getElementById("points-mode-text");
  const timerWidgetEl = document.getElementById("timer-widget");
  const timerDisplayEl = document.getElementById("timer-display");
  const timerToggleBtn = document.getElementById("timer-toggle-btn");
  const timerResetBtn = document.getElementById("timer-reset-btn");
  const qCounterEl = document.getElementById("q-counter");
  const themeMusicBtn = document.getElementById("theme-music-btn");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const qMapBtn = document.getElementById("q-map-btn");
  const closeMapBtn = document.getElementById("close-map-btn");
  const qMapDrawerEl = document.getElementById("q-map-drawer");
  const qMapListEl = document.getElementById("q-map-list");
  const endQuizBtn = document.getElementById("end-quiz-btn");

  const scoreboardHintEl = document.getElementById("scoreboard-hint");
  const studentTurnControlsEl = document.getElementById("student-turn-controls");
  const randomStudentBtn = document.getElementById("random-student-btn");
  const nextStudentBtn = document.getElementById("next-student-btn");
  const scoreboardCardsEl = document.getElementById("scoreboard-cards");

  const qDifficultyBadgeEl = document.getElementById("q-difficulty-badge");
  const qSourceBadgeEl = document.getElementById("q-source-badge");
  const qSectorChipEl = document.getElementById("q-sector-chip");
  const questionTextEl = document.getElementById("question-text");
  const visualStageEl = document.getElementById("visual-stage");
  const physicsVisualCanvas = document.getElementById("physics-visual-canvas");

  const optionsLockedBannerEl = document.getElementById("options-locked-banner");
  const giveOptionsBtn = document.getElementById("give-options-btn");
  const optionsGridEl = document.getElementById("options-grid");
  const answerRevealCardEl = document.getElementById("answer-reveal-card");
  const revealedAnswerTextEl = document.getElementById("revealed-answer-text");
  const revealedExplanationEl = document.getElementById("revealed-explanation");

  const lifeline5050Btn = document.getElementById("lifeline-5050-btn");
  const revealAnswerBtn = document.getElementById("reveal-answer-btn");
  const awardPointsBtn = document.getElementById("award-points-btn");
  const prevQBtn = document.getElementById("prev-q-btn");
  const nextQBtn = document.getElementById("next-q-btn");

  const podiumListEl = document.getElementById("podium-list");
  const playAgainBtn = document.getElementById("play-again-btn");
  const backLobbyBtn = document.getElementById("back-lobby-btn");
  const confettiCanvas = document.getElementById("confetti-canvas");

  // ==================== HELPERS ====================
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildShuffledDeck() {
    const deck = [];
    SECTORS.forEach((sec) => {
      if (state.selectedSectors.has(sec.id)) {
        const chapterQs = QUESTIONS.filter((q) => q.sector === sec.id);
        if (state.isTeacher && state.questionOrder === "ordered") {
          deck.push(...shuffleArray(chapterQs));
        } else {
          deck.push(...chapterQs);
        }
      }
    });
    if (!state.isTeacher || state.questionOrder === "shuffled") {
      return shuffleArray(deck);
    }
    return deck;
  }

  function getParticipants() {
    if (!state.isTeacher) return [state.soloPlayer];
    if (state.playMode === "student") {
      const selected = state.students.filter((s) => s.selected !== false);
      return selected.length > 0 ? selected : state.students;
    }
    return state.groups;
  }

  function getActiveParticipant() {
    const list = getParticipants();
    return list.find((p) => p.id === state.activeParticipantId) || list[0];
  }

  function getQuestionPoints(q, qs) {
    if (q.difficulty === "hard") return 10;
    if (!state.isTeacher) return 10; // Solo student direct attempt
    return qs.optionsShown ? 5 : 10;
  }

  function switchScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
    if (name !== "quiz" && window.KBC_VISUALS) {
      window.KBC_VISUALS.stopVisual();
    }
  }

  // ==================== TEACHER AUTH & ROLE UI ====================
  function syncAccessModeUI() {
    document.querySelectorAll(".teacher-only").forEach((el) => {
      el.classList.toggle("hidden", !state.isTeacher);
    });

    if (state.isTeacher) {
      accessModePill.className = "access-pill teacher";
      accessModePill.textContent = "👩‍🏫 Teacher Mode (Admin)";
      teacherAuthBtn.textContent = "Logout to Student Mode";
      soloLobbyPanel.classList.add("hidden");
      teacherLobbyPanel.classList.remove("hidden");
    } else {
      accessModePill.className = "access-pill student";
      accessModePill.textContent = "🎓 Student Mode (Solo Test)";
      teacherAuthBtn.textContent = "🔐 Teacher Login";
      soloLobbyPanel.classList.remove("hidden");
      teacherLobbyPanel.classList.add("hidden");
    }
  }

  teacherAuthBtn.addEventListener("click", () => {
    if (state.isTeacher) {
      state.isTeacher = false;
      syncAccessModeUI();
      return;
    }
    teacherPasswordInput.value = "";
    teacherLoginError.classList.add("hidden");
    teacherModal.classList.remove("hidden");
    setTimeout(() => teacherPasswordInput.focus(), 50);
  });

  closeTeacherModalBtn.addEventListener("click", () => teacherModal.classList.add("hidden"));

  function attemptTeacherLogin() {
    if (teacherPasswordInput.value.trim() === ADMIN_PASS) {
      state.isTeacher = true;
      teacherModal.classList.add("hidden");
      syncAccessModeUI();
    } else {
      teacherLoginError.classList.remove("hidden");
    }
  }

  teacherLoginSubmitBtn.addEventListener("click", attemptTeacherLogin);
  teacherPasswordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") attemptTeacherLogin();
  });

  // ==================== LOBBY RENDERING ====================
  function renderSoloRosterDropdown() {
    soloStudentSelect.innerHTML = "";
    FOUNDATION_26_STUDENTS.forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      soloStudentSelect.appendChild(opt);
    });
  }

  function renderLobbySectors() {
    sectorSelectorEl.innerHTML = "";
    SECTORS.forEach((sec) => {
      const count = QUESTIONS.filter((q) => q.sector === sec.id).length;
      const isSelected = state.selectedSectors.has(sec.id);
      const card = document.createElement("div");
      card.className = `sector-card ${isSelected ? "selected" : ""}`;
      card.innerHTML = `
        <div class="sector-icon">${sec.icon}</div>
        <div class="sector-info">
          <div class="sector-top">
            <span class="sector-name">${sec.name}</span>
            <span class="sector-ch">${sec.chapter} • ${count} Qs</span>
          </div>
          <p class="sector-desc">${sec.description}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        if (state.selectedSectors.has(sec.id)) {
          if (state.selectedSectors.size > 1) state.selectedSectors.delete(sec.id);
        } else {
          state.selectedSectors.add(sec.id);
        }
        renderLobbySectors();
      });
      sectorSelectorEl.appendChild(card);
    });
  }

  function renderParticipantSetupList(list, containerEl, labelPrefix) {
    containerEl.innerHTML = "";
    list.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "group-input-row";
      row.innerHTML = `
        <input type="text" value="${item.name}" maxlength="28" aria-label="${labelPrefix} ${idx + 1} name" />
        <button type="button" class="icon-btn" title="Delete ${labelPrefix}" ${list.length <= 1 ? "disabled" : ""}>✕</button>
      `;
      row.querySelector("input").addEventListener("input", (e) => {
        item.name = e.target.value.trim() || `${labelPrefix} ${idx + 1}`;
      });
      row.querySelector("button").addEventListener("click", () => {
        if (list.length > 1) {
          list.splice(idx, 1);
          renderLobbyParticipants();
        }
      });
      containerEl.appendChild(row);
    });
  }

  function renderStudentDropdown() {
    const selectedCount = state.students.filter((s) => s.selected !== false).length;
    const total = state.students.length;
    studentCountEl.textContent = `${selectedCount} / ${total}`;
    studentDropdownLabel.textContent =
      selectedCount === total
        ? `All Students Selected (${total} / ${total})`
        : selectedCount === 0
        ? `No Students Selected (0 / ${total})`
        : `${selectedCount} of ${total} Students Selected`;

    studentCheckboxList.innerHTML = "";
    state.students.forEach((stu) => {
      const label = document.createElement("label");
      label.className = "dropdown-checkbox-item";
      label.innerHTML = `
        <input type="checkbox" ${stu.selected !== false ? "checked" : ""} />
        <span>${stu.name}</span>
      `;
      const cb = label.querySelector("input");
      cb.addEventListener("change", () => {
        stu.selected = cb.checked;
        renderStudentDropdown();
      });
      studentCheckboxList.appendChild(label);
    });
  }

  function renderLobbyParticipants() {
    renderParticipantSetupList(state.groups, groupsSetupListEl, "Group");
    renderParticipantSetupList(state.students, studentsSetupListEl, "Student");
    renderStudentDropdown();
  }

  modeGroupBtn.addEventListener("click", () => {
    state.playMode = "group";
    modeGroupBtn.classList.add("active");
    modeStudentBtn.classList.remove("active");
    groupModePanel.classList.remove("hidden");
    studentModePanel.classList.add("hidden");
  });

  modeStudentBtn.addEventListener("click", () => {
    state.playMode = "student";
    modeStudentBtn.classList.add("active");
    modeGroupBtn.classList.remove("active");
    studentModePanel.classList.remove("hidden");
    groupModePanel.classList.add("hidden");
  });

  studentDropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    studentDropdownMenu.classList.toggle("hidden");
  });

  if (orderChapterBtn && orderShuffleBtn) {
    orderChapterBtn.addEventListener("click", () => {
      state.questionOrder = "ordered";
      orderChapterBtn.classList.add("active");
      orderShuffleBtn.classList.remove("active");
    });
    orderShuffleBtn.addEventListener("click", () => {
      state.questionOrder = "shuffled";
      orderShuffleBtn.classList.add("active");
      orderChapterBtn.classList.remove("active");
    });
  }

  if (stageStudentDropdownBtn) {
    stageStudentDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stageStudentDropdownMenu.classList.toggle("hidden");
    });
  }

  if (startNextRoundBtn) {
    startNextRoundBtn.addEventListener("click", () => {
      state.roundNumber++;
      state.answeredThisRound.clear();
      roundCompleteBanner.classList.add("hidden");
      renderScoreboard();
    });
  }

  document.addEventListener("click", (e) => {
    if (studentDropdownEl && !studentDropdownEl.contains(e.target)) {
      studentDropdownMenu.classList.add("hidden");
    }
    if (stageStudentDropdown && !stageStudentDropdown.contains(e.target)) {
      stageStudentDropdownMenu.classList.add("hidden");
    }
  });

  selectAllStudentsBtn.addEventListener("click", () => {
    state.students.forEach((s) => (s.selected = true));
    renderStudentDropdown();
  });

  clearAllStudentsBtn.addEventListener("click", () => {
    state.students.forEach((s) => (s.selected = false));
    renderStudentDropdown();
  });

  selectAllSectorsBtn.addEventListener("click", () => {
    SECTORS.forEach((s) => state.selectedSectors.add(s.id));
    renderLobbySectors();
  });

  addGroupBtn.addEventListener("click", () => {
    if (state.groups.length >= 8) return;
    const nextLetter = String.fromCharCode(65 + state.groups.length);
    state.groups.push({ id: Date.now() + Math.random(), name: `Group ${nextLetter}`, score: 0 });
    renderLobbyParticipants();
  });

  addStudentBtn.addEventListener("click", () => {
    state.students.push({ id: Date.now() + Math.random(), name: `Student ${state.students.length + 1}`, score: 0, selected: true });
    renderLobbyParticipants();
  });

  importStudentsBtn.addEventListener("click", () => {
    const raw = studentPasteInput.value.trim();
    if (!raw) return;
    const names = raw.split(/[\n,]+/).map((n) => n.trim()).filter(Boolean);
    if (names.length === 0) return;
    state.students = names.map((name, i) => ({ id: Date.now() + i, name, score: 0, selected: true }));
    studentPasteInput.value = "";
    fetchStatusMsg.className = "fetch-status";
    fetchStatusMsg.textContent = `Imported ${names.length} students into Student Mode!`;
    fetchStatusMsg.classList.remove("hidden");
    renderLobbyParticipants();
  });

  loadSampleStudentsBtn.addEventListener("click", () => {
    state.students = FOUNDATION_26_STUDENTS.map((name, i) => ({ id: Date.now() + i, name, score: 0, selected: true }));
    fetchStatusMsg.className = "fetch-status";
    fetchStatusMsg.textContent = `Loaded ${FOUNDATION_26_STUDENTS.length} students from CLASS 9 Foundation'26.`;
    fetchStatusMsg.classList.remove("hidden");
    renderLobbyParticipants();
  });

  fetchK10Btn.addEventListener("click", async () => {
    fetchStatusMsg.className = "fetch-status";
    fetchStatusMsg.textContent = "Connecting to finances.k10classes.com...";
    fetchStatusMsg.classList.remove("hidden");
    fetchStatusMsg.className = "fetch-status warn";
    fetchStatusMsg.textContent =
      "finances.k10classes.com requires sign-in. Copy & paste student names in the box below or use Reset CLASS 9 Foundation'26.";
  });

  // ==================== START QUIZ ====================
  startQuizBtn.addEventListener("click", () => {
    if (!state.isTeacher) {
      const custom = soloCustomName.value.trim();
      state.soloPlayer.name = custom || soloStudentSelect.value || "Student";
      state.soloPlayer.score = 0;
      const soloVal = soloTimerSelect ? parseInt(soloTimerSelect.value, 10) : 45;
      state.timerDuration = Math.min(60, Math.max(30, soloVal || 45));
    } else {
      state.timerDuration = parseInt(timerSelectEl.value, 10);
    }

    const participants = getParticipants();
    participants.forEach((p) => (p.score = 0));
    state.activeParticipantId = participants[0].id;
    state.roundNumber = 1;
    state.answeredThisRound.clear();
    roundCompleteBanner.classList.add("hidden");
    state.deck = buildShuffledDeck();
    state.currentIndex = 0;
    state.questionStates = {};

    if (!state.isTeacher) {
      scoreboardHintEl.textContent = "Student Mode (Solo Test) — Auto-advances when timer hits 0:";
      studentTurnControlsEl.classList.add("hidden");
    } else if (state.playMode === "student") {
      scoreboardHintEl.textContent = "Teacher Student Mode — Pick from dropdown or Next Student (50% timer on pass):";
      studentTurnControlsEl.classList.remove("hidden");
    } else {
      scoreboardHintEl.textContent = "Teacher Group Mode — Click a group to select or use +5 / -5 overrides:";
      studentTurnControlsEl.classList.add("hidden");
    }

    syncAccessModeUI();
    switchScreen("quiz");
    renderScoreboard();
    renderQuestion();
    sfx.playQuestionStart();
  });

  // ==================== SCOREBOARD & +5 / -5 OVERRIDES ====================
  function selectParticipantOnStage(participantId) {
    const changed = participantId !== state.activeParticipantId;
    state.activeParticipantId = participantId;
    renderScoreboard();
    updateAwardButton();

    if (changed && state.isTeacher && state.playMode === "student" && state.timerDuration > 0) {
      const q = state.deck[state.currentIndex];
      const qs = q ? getQState(q.id) : null;
      if (qs && !qs.answerRevealed) {
        const halfTime = Math.max(1, Math.ceil(state.timerDuration * 0.5));
        resetAndStartTimer(halfTime);
      }
    }
  }

  function markStudentAnsweredCurrentRound() {
    if (state.isTeacher && state.playMode === "student") {
      const active = getActiveParticipant();
      if (active) state.answeredThisRound.add(active.id);
    }
  }

  function renderScoreboard() {
    const participants = getParticipants();
    const isTeacherStudentMode = state.isTeacher && state.playMode === "student";

    if (isTeacherStudentMode) {
      scoreboardCardsEl.classList.add("hidden");
      teacherStudentBar.classList.remove("hidden");

      const active = getActiveParticipant();
      const answeredCount = participants.filter((p) => state.answeredThisRound.has(p.id)).length;
      const totalCount = participants.length;
      const isDone = state.answeredThisRound.has(active.id);

      activeStudentPill.innerHTML = `
        <div class="group-name-wrap">
          <span class="group-label">${active.name}</span>
          <span class="group-turn-tag">${isDone ? "✓ Answered This Round" : "★ On Hot Seat"} • Round ${state.roundNumber}</span>
        </div>
        <div class="score-card-right">
          <div class="group-points">${active.score}</div>
          <div class="score-override-btns">
            <button type="button" class="btn-override plus" data-delta="5" title="Add 5 pts">+5</button>
            <button type="button" class="btn-override minus" data-delta="-5" title="Subtract 5 pts">-5</button>
          </div>
        </div>
      `;

      activeStudentPill.querySelectorAll(".btn-override").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          active.score += parseInt(btn.dataset.delta, 10);
          renderScoreboard();
        });
      });

      stageStudentDropdownLabel.textContent = `Students (${answeredCount}/${totalCount} done)`;
      roundProgressLabel.textContent = `Round ${state.roundNumber} • ${answeredCount} / ${totalCount} answered`;

      stageStudentList.innerHTML = "";
      participants.forEach((p) => {
        const done = state.answeredThisRound.has(p.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `stage-student-option ${p.id === active.id ? "current" : ""} ${done ? "done" : ""}`;
        btn.innerHTML = `
          <span>${done ? "✓ " : ""}${p.name}</span>
          <span class="student-opt-meta">${p.score} pts${done ? " • Done" : ""}</span>
        `;
        btn.addEventListener("click", () => {
          stageStudentDropdownMenu.classList.add("hidden");
          selectParticipantOnStage(p.id);
        });
        stageStudentList.appendChild(btn);
      });

      if (totalCount > 0 && answeredCount >= totalCount) {
        roundCompleteText.textContent = `🎉 Round ${state.roundNumber} complete! All ${totalCount} students covered.`;
        roundCompleteBanner.classList.remove("hidden");
      } else {
        roundCompleteBanner.classList.add("hidden");
      }

      updateAwardButton();
      return;
    }

    // Standard card grid for Group Mode & Solo Student Mode
    teacherStudentBar.classList.add("hidden");
    roundCompleteBanner.classList.add("hidden");
    scoreboardCardsEl.classList.remove("hidden");
    scoreboardCardsEl.innerHTML = "";
    participants.forEach((p) => {
      const isActive = p.id === state.activeParticipantId;
      const card = document.createElement("div");
      card.className = `group-score-card ${isActive ? "active-group" : ""}`;

      const overrideHtml = state.isTeacher
        ? `<div class="score-override-btns">
             <button type="button" class="btn-override plus" data-delta="5" title="Add 5 pts">+5</button>
             <button type="button" class="btn-override minus" data-delta="-5" title="Subtract 5 pts">-5</button>
           </div>`
        : "";

      card.innerHTML = `
        <div class="group-name-wrap">
          <span class="group-label">${p.name}</span>
          <span class="group-turn-tag">${isActive ? "★ On Hot Seat" : "Click to select"}</span>
        </div>
        <div class="score-card-right">
          <div class="group-points">${p.score}</div>
          ${overrideHtml}
        </div>
      `;

      card.addEventListener("click", (e) => {
        const btn = e.target.closest(".btn-override");
        if (btn && state.isTeacher) {
          e.stopPropagation();
          const delta = parseInt(btn.dataset.delta, 10);
          p.score += delta;
          renderScoreboard();
          return;
        }
        if (state.isTeacher) selectParticipantOnStage(p.id);
      });

      scoreboardCardsEl.appendChild(card);
    });
    updateAwardButton();
  }

  randomStudentBtn.addEventListener("click", () => {
    const list = getParticipants();
    if (list.length <= 1) return;
    const unanswered = list.filter((s) => s.id !== state.activeParticipantId && !state.answeredThisRound.has(s.id));
    const pool = unanswered.length > 0 ? unanswered : list.filter((s) => s.id !== state.activeParticipantId);
    selectParticipantOnStage(pool[Math.floor(Math.random() * pool.length)].id);
  });

  nextStudentBtn.addEventListener("click", () => {
    const list = getParticipants();
    if (list.length === 0) return;
    const curIdx = list.findIndex((s) => s.id === state.activeParticipantId);
    // Prefer next student not yet answered this round
    for (let offset = 1; offset <= list.length; offset++) {
      const candidate = list[(curIdx + offset) % list.length];
      if (!state.answeredThisRound.has(candidate.id)) {
        selectParticipantOnStage(candidate.id);
        return;
      }
    }
    selectParticipantOnStage(list[(curIdx + 1) % list.length].id);
  });

  // ==================== QUESTION RENDERING ====================
  function getQState(qId) {
    if (!state.questionStates[qId]) {
      state.questionStates[qId] = {
        optionsShown: false,
        lockedOption: null,
        answerRevealed: false,
        awardedTo: null,
        eliminatedIndices: []
      };
    }
    return state.questionStates[qId];
  }

  function renderQuestion() {
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    const sector = SECTORS.find((s) => s.id === q.sector);

    // Hard questions or Student Mode always show options directly
    const showOptionsNow = !state.isTeacher || q.difficulty === "hard" || qs.optionsShown;
    if (q.difficulty === "hard" || !state.isTeacher) {
      qs.optionsShown = true;
    }

    currentSectorLabelEl.textContent = `${sector.icon} ${sector.name}`;
    qCounterEl.textContent = `Q ${state.currentIndex + 1} / ${state.deck.length}`;
    qSourceBadgeEl.textContent = q.source;
    qSectorChipEl.textContent = `${sector.chapter} • ${sector.name}`;
    questionTextEl.textContent = q.question;

    // Difficulty badge (Red = Hard, Amber = Medium, Green = Easy)
    const diff = q.difficulty || "easy";
    const diffLabels = { easy: "Easy", medium: "Medium", hard: "Hard • 10 pts" };
    qDifficultyBadgeEl.className = `diff-badge diff-${diff}`;
    qDifficultyBadgeEl.textContent = diffLabels[diff] || "Easy";

    // Animated Physics Visual
    if (q.visual && window.KBC_VISUALS) {
      visualStageEl.classList.remove("hidden");
      window.KBC_VISUALS.renderVisual(physicsVisualCanvas, q.visual);
    } else {
      visualStageEl.classList.add("hidden");
      if (window.KBC_VISUALS) window.KBC_VISUALS.stopVisual();
    }

    // Points mode badge
    const pts = getQuestionPoints(q, qs);
    if (q.difficulty === "hard") {
      pointsModeBadgeEl.className = "points-badge mode-120";
      pointsModeTextEl.textContent = "10 POINTS • HARD DIRECT OPTIONS";
    } else if (!state.isTeacher) {
      pointsModeBadgeEl.className = "points-badge mode-10";
      pointsModeTextEl.textContent = `${pts} POINTS • SOLO CHALLENGE`;
    } else if (qs.optionsShown) {
      pointsModeBadgeEl.className = "points-badge mode-5";
      pointsModeTextEl.textContent = "5 POINTS • WITH OPTIONS";
    } else {
      pointsModeBadgeEl.className = "points-badge mode-10";
      pointsModeTextEl.textContent = "10 POINTS • DIRECT ANSWER";
    }

    // Options banner & masking (only in Teacher Mode for Easy/Medium before Give Options)
    if (showOptionsNow) {
      optionsLockedBannerEl.classList.add("hidden");
      optionsGridEl.classList.remove("masked");
      if (state.isTeacher) {
        lifeline5050Btn.classList.remove("hidden");
        lifeline5050Btn.disabled = qs.eliminatedIndices.length > 0 || qs.answerRevealed;
      }
    } else {
      optionsLockedBannerEl.classList.remove("hidden");
      optionsGridEl.classList.add("masked");
      lifeline5050Btn.classList.add("hidden");
    }

    const letters = ["A", "B", "C", "D"];
    optionsGridEl.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "kbc-option";

      if (qs.eliminatedIndices.includes(idx)) btn.classList.add("eliminated");
      if (qs.lockedOption === idx && !qs.answerRevealed) btn.classList.add("locked");
      if (qs.answerRevealed) {
        if (idx === q.correctIndex) btn.classList.add("correct");
        else if (qs.lockedOption === idx) btn.classList.add("wrong");
      }

      btn.innerHTML = `
        <span class="option-letter">${letters[idx]}</span>
        <span class="option-text">${showOptionsNow ? optText : "Option " + letters[idx] + " (Hidden)"}</span>
      `;

      btn.disabled = !showOptionsNow || qs.answerRevealed || qs.eliminatedIndices.includes(idx);
      btn.addEventListener("click", () => {
        qs.lockedOption = idx;
        if (!state.isTeacher) {
          // Student Mode: auto-reveal & auto-award immediately!
          qs.answerRevealed = true;
          const earned = idx === q.correctIndex ? getQuestionPoints(q, qs) : 0;
          if (earned > 0 && !qs.awardedTo) {
            state.soloPlayer.score += earned;
            qs.awardedTo = { id: state.soloPlayer.id, points: earned };
            sfx.playCorrect();
          } else {
            sfx.playWrong();
          }
          renderScoreboard();
          renderQuestion();
        } else {
          sfx.playLock();
          renderQuestion();
        }
      });
      optionsGridEl.appendChild(btn);
    });

    if (qs.answerRevealed) {
      answerRevealCardEl.classList.remove("hidden");
      revealedAnswerTextEl.textContent = `${letters[q.correctIndex]}) ${q.options[q.correctIndex]}`;
      revealedExplanationEl.textContent = q.explanation;
      revealAnswerBtn.disabled = true;
    } else {
      answerRevealCardEl.classList.add("hidden");
      revealAnswerBtn.disabled = false;
    }

    prevQBtn.disabled = state.currentIndex === 0;
    nextQBtn.textContent = state.currentIndex === state.deck.length - 1 ? "Finish & View Results 🏆" : "Next Question →";

    updateAwardButton();
    renderQuestionMap();
    resetAndStartTimer();
  }

  function updateAwardButton() {
    if (!state.isTeacher) return;
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    const pts = getQuestionPoints(q, qs);
    const active = getActiveParticipant();

    if (qs.awardedTo) {
      const winner = getParticipants().find((p) => p.id === qs.awardedTo.id);
      awardPointsBtn.disabled = true;
      awardPointsBtn.innerHTML = `✓ Awarded +${qs.awardedTo.points} pts to ${winner ? winner.name : "Player"}`;
    } else {
      awardPointsBtn.disabled = false;
      awardPointsBtn.innerHTML = `🏆 Award <span>${pts}</span> pts to <span>${active.name}</span>`;
    }
  }

  // ==================== HOST ACTIONS ====================
  giveOptionsBtn.addEventListener("click", () => {
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    qs.optionsShown = true;
    sfx.playGiveOptions();
    renderQuestion();
  });

  lifeline5050Btn.addEventListener("click", () => {
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    if (!qs.optionsShown || qs.eliminatedIndices.length > 0 || qs.answerRevealed) return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== q.correctIndex);
    wrongIndices.sort(() => Math.random() - 0.5);
    qs.eliminatedIndices = wrongIndices.slice(0, 2);
    sfx.playLock();
    renderQuestion();
  });

  revealAnswerBtn.addEventListener("click", () => {
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    qs.answerRevealed = true;
    markStudentAnsweredCurrentRound();
    stopTimer();
    if (qs.optionsShown && qs.lockedOption !== null && qs.lockedOption !== q.correctIndex) sfx.playWrong();
    else sfx.playCorrect();
    renderScoreboard();
    renderQuestion();
  });

  awardPointsBtn.addEventListener("click", () => {
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    if (qs.awardedTo) return;
    const pts = getQuestionPoints(q, qs);
    const active = getActiveParticipant();
    active.score += pts;
    qs.awardedTo = { id: active.id, points: pts };
    markStudentAnsweredCurrentRound();
    sfx.playCorrect();
    renderScoreboard();
    updateAwardButton();
  });

  prevQBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion();
      sfx.playQuestionStart();
    }
  });

  nextQBtn.addEventListener("click", () => {
    if (state.currentIndex < state.deck.length - 1) {
      state.currentIndex++;
      renderQuestion();
      sfx.playQuestionStart();
    } else {
      showResults();
    }
  });

  endQuizBtn.addEventListener("click", showResults);

  // ==================== TIMER ====================
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    sfx.stopTickLoop();
  }

  function resetAndStartTimer(customSeconds = null) {
    stopTimer();
    if (state.timerDuration <= 0) {
      timerWidgetEl.classList.add("hidden");
      return;
    }
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    timerWidgetEl.classList.remove("hidden");
    timerWidgetEl.classList.remove("urgent");

    if (qs.answerRevealed) {
      timerDisplayEl.textContent = "Done";
      return;
    }

    state.timerRemaining = customSeconds !== null ? customSeconds : state.timerDuration;
    state.timerPaused = false;
    timerToggleBtn.textContent = "⏸";
    timerDisplayEl.textContent = `${state.timerRemaining}s`;
    sfx.startTickLoop();

    state.timerInterval = setInterval(() => {
      if (state.timerPaused) return;
      state.timerRemaining--;
      timerDisplayEl.textContent = `${Math.max(0, state.timerRemaining)}s`;
      if (state.timerRemaining <= 10) timerWidgetEl.classList.add("urgent");
      if (state.timerRemaining <= 0) {
        stopTimer();
        sfx.playWrong();
        if (!state.isTeacher) {
          // Student Mode: auto-advance to next question when timer hits 0!
          setTimeout(() => {
            if (state.currentIndex < state.deck.length - 1) {
              state.currentIndex++;
              renderQuestion();
              sfx.playQuestionStart();
            } else {
              showResults();
            }
          }, 500);
        }
      }
    }, 1000);
  }

  timerToggleBtn.addEventListener("click", () => {
    state.timerPaused = !state.timerPaused;
    timerToggleBtn.textContent = state.timerPaused ? "▶" : "⏸";
    if (state.timerPaused) sfx.pauseTickLoop();
    else sfx.resumeTickLoop();
  });

  timerResetBtn.addEventListener("click", () => resetAndStartTimer(state.timerDuration));

  // ==================== SOUND, THEME MUSIC & QUESTION MAP ====================
  themeMusicBtn.addEventListener("click", () => {
    if (sfx.musicEnabled) {
      sfx.stopThemeMusic();
      themeMusicBtn.style.borderColor = "";
    } else {
      sfx.startThemeMusic();
      themeMusicBtn.style.borderColor = "var(--gold-main)";
    }
  });

  soundToggleBtn.addEventListener("click", () => {
    sfx.enabled = !sfx.enabled;
    soundToggleBtn.textContent = sfx.enabled ? "🔊" : "🔇";
    if (!sfx.enabled) {
      sfx.stopThemeMusic();
      sfx.stopTickLoop();
      sfx._stopCues();
      themeMusicBtn.style.borderColor = "";
    }
  });

  qMapBtn.addEventListener("click", () => qMapDrawerEl.classList.remove("hidden"));
  closeMapBtn.addEventListener("click", () => qMapDrawerEl.classList.add("hidden"));

  function renderQuestionMap() {
    qMapListEl.innerHTML = "";
    state.deck.forEach((q, idx) => {
      const qs = getQState(q.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `q-map-item ${idx === state.currentIndex ? "current" : ""}`;
      const diffTag = (q.difficulty || "easy").toUpperCase();
      const statusIcon = qs.answerRevealed ? "✓" : diffTag;
      btn.textContent = `Q${idx + 1} [${statusIcon}] — ${q.question.slice(0, 38)}...`;
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        qMapDrawerEl.classList.add("hidden");
        renderQuestion();
        sfx.playQuestionStart();
      });
      qMapListEl.appendChild(btn);
    });
  }

  // ==================== RESULTS & CONFETTI ====================
  function showResults() {
    stopTimer();
    switchScreen("results");
    const sorted = [...getParticipants()].sort((a, b) => b.score - a.score);
    const medals = ["🥇", "🥈", "🥉"];

    podiumListEl.innerHTML = "";
    sorted.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = `podium-row ${idx === 0 ? "rank-1" : ""}`;
      row.innerHTML = `
        <div class="podium-left">
          <span class="podium-rank">${medals[idx] || `#${idx + 1}`}</span>
          <span>${p.name}</span>
        </div>
        <div class="podium-score">${p.score} pts</div>
      `;
      podiumListEl.appendChild(row);
    });

    sfx.playCorrect();
    launchConfetti();
  }

  playAgainBtn.addEventListener("click", () => {
    stopConfetti();
    getParticipants().forEach((p) => (p.score = 0));
    state.deck = buildShuffledDeck();
    state.currentIndex = 0;
    state.questionStates = {};
    switchScreen("quiz");
    renderScoreboard();
    renderQuestion();
  });

  backLobbyBtn.addEventListener("click", () => {
    stopConfetti();
    switchScreen("lobby");
  });

  let confettiAnimId = null;
  function launchConfetti() {
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const colors = ["#f5d061", "#d4af37", "#38bdf8", "#34d399", "#ffffff"];
    const pieces = Array.from({ length: 120 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      w: 7 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      vy: 2 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 2,
      rot: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function frame() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      pieces.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += 0.04;
        if (p.y > confettiCanvas.height) {
          p.y = -10;
          p.x = Math.random() * confettiCanvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      confettiAnimId = requestAnimationFrame(frame);
    }
    frame();
  }

  function stopConfetti() {
    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    const ctx = confettiCanvas.getContext("2d");
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }

  // Custom Quiz Title & Custom KBC Audio Files
  const customTitleInput = document.getElementById("custom-title-input");
  const mainTitleEl = document.querySelector(".main-title");
  const topbarTitleEl = document.querySelector(".topbar-title");
  if (customTitleInput) {
    customTitleInput.addEventListener("input", (e) => {
      const val = e.target.value.trim() || "KBC: Kyu Bane Crorepati";
      if (mainTitleEl) mainTitleEl.textContent = val;
      if (topbarTitleEl) topbarTitleEl.textContent = val;
      document.title = `${val} — Class 9 Chemistry`;
    });
  }

  document.querySelectorAll("input[data-audio-key]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) sfx.setCustomAudio(input.dataset.audioKey, file);
    });
  });

  // Fullscreen Visual Lightbox (Zero-Scroll Classroom Zoom)
  const expandVisualBtn = document.getElementById("expand-visual-btn");
  const visualLightbox = document.getElementById("visual-lightbox");
  const closeLightboxBtn = document.getElementById("close-lightbox-btn");
  const lightboxCanvas = document.getElementById("lightbox-canvas");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  if (expandVisualBtn && visualLightbox) {
    expandVisualBtn.addEventListener("click", () => {
      const q = state.deck[state.currentIndex];
      if (!q || !q.visual) return;
      if (lightboxTitle) lightboxTitle.textContent = q.source + " — Visual";
      visualLightbox.classList.remove("hidden");
      if (lightboxImg && (q.visual === "ionic_nacl" || q.visual === "covalent_water")) {
        lightboxImg.classList.remove("hidden");
      } else if (lightboxImg) {
        lightboxImg.classList.add("hidden");
      }
      if (lightboxCanvas && window.KBC_VISUALS) {
        window.KBC_VISUALS.renderVisual(lightboxCanvas, q.visual);
      }
    });

    const closeBox = () => {
      visualLightbox.classList.add("hidden");
      const q = state.deck[state.currentIndex];
      if (q && q.visual && window.KBC_VISUALS && physicsVisualCanvas) {
        window.KBC_VISUALS.renderVisual(physicsVisualCanvas, q.visual);
      }
    };

    if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeBox);
    visualLightbox.addEventListener("click", (e) => {
      if (e.target === visualLightbox) closeBox();
    });
  }

  // Boot
  syncAccessModeUI();
  renderSoloRosterDropdown();
  renderLobbySectors();
  renderLobbyParticipants();
})();
