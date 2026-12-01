(function () {
  const SECTORS = window.KBC_SECTORS || [];
  const QUESTIONS = window.KBC_QUESTIONS || [];

  // ==================== WEB AUDIO SFX & KBC MUSIC ENGINE ====================
  class SoundEngine {
    constructor() {
      this.enabled = true;
      this.musicEnabled = false;
      this.musicInterval = null;
      this.musicStep = 0;
      this.ctx = null;
      this.customAudio = {}; // key -> Audio element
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
      if (this.customAudio[key]) {
        this.customAudio[key].pause();
      }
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
      if (key !== "theme" && key !== "tick") {
        this._stopCues();
      }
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
      if (this.enabled && this.customAudio.tick) {
        this.customAudio.tick.play().catch(() => {});
      }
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
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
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

    // Iconic KBC-style D-minor dramatic motif loop
    startThemeMusic() {
      this.stopThemeMusic();
      this.musicEnabled = true;
      if (this._playCustom("theme")) return;
      const motif = [
        { f: 146.83, d: 0.35, t: "sawtooth", v: 0.05 }, // D3
        { f: 220.00, d: 0.25, t: "triangle", v: 0.06 }, // A3
        { f: 233.08, d: 0.25, t: "triangle", v: 0.06 }, // Bb3
        { f: 220.00, d: 0.35, t: "triangle", v: 0.06 }, // A3
        { f: 174.61, d: 0.30, t: "sawtooth", v: 0.05 }, // F3
        { f: 164.81, d: 0.30, t: "triangle", v: 0.06 }, // E3
        { f: 146.83, d: 0.45, t: "sawtooth", v: 0.055 }, // D3
        { f: 110.00, d: 0.45, t: "triangle", v: 0.05 }  // A2
      ];
      this.musicStep = 0;
      const playStep = () => {
        if (!this.musicEnabled || !this.enabled) return;
        const note = motif[this.musicStep % motif.length];
        this.playTone(note.f, note.d, note.t, note.v, 0);
        // Subtle timpani pulse every 4 beats
        if (this.musicStep % 4 === 0) {
          this.playTone(73.42, 0.28, "sine", 0.08, 0);
        }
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

    // Crisp KBC-style clock tick-tock every second
    playTick(urgent = false) {
      if (!this.enabled) return;
      if (this._playCustom("tick")) return;
      const freq = urgent ? 1150 : 880;
      const subFreq = urgent ? 620 : 480;
      this.playTone(freq, 0.045, "triangle", urgent ? 0.13 : 0.09, 0);
      this.playTone(subFreq, 0.035, "sine", 0.06, 0.05);
    }

    playQuestionStart() {
      if (this._playCustom("question")) return;
      // Dramatic KBC question arrival chord
      this.playTone(146.83, 0.45, "sawtooth", 0.06, 0);
      this.playTone(220.00, 0.45, "triangle", 0.09, 0.05);
      this.playTone(293.66, 0.55, "triangle", 0.11, 0.12);
    }

    playGiveOptions() {
      this.playTone(440, 0.14, "sine", 0.1, 0);
      this.playTone(554.37, 0.14, "sine", 0.1, 0.08);
      this.playTone(659.25, 0.25, "sine", 0.12, 0.16);
    }

    playLock() {
      if (this._playCustom("lock")) return;
      // "Lock kiya jaye!" dramatic hit
      this.playTone(146.83, 0.35, "triangle", 0.12, 0);
      this.playTone(293.66, 0.25, "sine", 0.1, 0.06);
      this.playTone(440.00, 0.3, "triangle", 0.1, 0.14);
    }

    playCorrect() {
      if (this._playCustom("correct")) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this.playTone(n, 0.32, "triangle", 0.14, i * 0.09));
    }

    playWrong() {
      if (this._playCustom("wrong")) return;
      this.playTone(220, 0.28, "sawtooth", 0.09, 0);
      this.playTone(174.61, 0.42, "sawtooth", 0.09, 0.18);
    }
  }

  const sfx = new SoundEngine();

  const FOUNDATION_26_STUDENTS = [
    "Anushka Bora",
    "Arnab Dey",
    "Arnab Goswami",
    "Asthanandini Hazarika",
    "Bhaskar Deori",
    "Chirag Biswash",
    "Dhrishni Lekharu",
    "Ipshita Sonowal",
    "Kanishk Gupta",
    "kuwali Gogoi",
    "Manish Pandit",
    "Priyanka Upadhayay",
    "Puja Hazarika",
    "Rajdeep Saha",
    "Ruqayah Hussain",
    "Subham Saha",
    "Tejash Gupta"
  ];

  // ==================== APPLICATION STATE ====================
  const state = {
    playMode: "group", // "group" | "student"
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

  const qSourceBadgeEl = document.getElementById("q-source-badge");
  const qSectorChipEl = document.getElementById("q-sector-chip");
  const questionTextEl = document.getElementById("question-text");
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
  function getParticipants() {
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

  function switchScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
  }

  // ==================== LOBBY RENDERING ====================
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
          if (state.selectedSectors.size > 1) {
            state.selectedSectors.delete(sec.id);
          }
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
      const input = row.querySelector("input");
      input.addEventListener("input", (e) => {
        item.name = e.target.value.trim() || `${labelPrefix} ${idx + 1}`;
      });
      const removeBtn = row.querySelector("button");
      removeBtn.addEventListener("click", () => {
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

  studentDropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    studentDropdownMenu.classList.toggle("hidden");
  });

  document.addEventListener("click", (e) => {
    if (studentDropdownEl && !studentDropdownEl.contains(e.target)) {
      studentDropdownMenu.classList.add("hidden");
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

  selectAllSectorsBtn.addEventListener("click", () => {
    SECTORS.forEach((s) => state.selectedSectors.add(s.id));
    renderLobbySectors();
  });

  addGroupBtn.addEventListener("click", () => {
    if (state.groups.length >= 8) return;
    const nextLetter = String.fromCharCode(65 + state.groups.length);
    state.groups.push({
      id: Date.now() + Math.random(),
      name: `Group ${nextLetter}`,
      score: 0
    });
    renderLobbyParticipants();
  });

  addStudentBtn.addEventListener("click", () => {
    state.students.push({
      id: Date.now() + Math.random(),
      name: `Student ${state.students.length + 1}`,
      score: 0,
      selected: true
    });
    renderLobbyParticipants();
  });

  importStudentsBtn.addEventListener("click", () => {
    const raw = studentPasteInput.value.trim();
    if (!raw) return;
    const names = raw
      .split(/[\n,]+/)
      .map((n) => n.trim())
      .filter(Boolean);
    if (names.length === 0) return;

    state.students = names.map((name, i) => ({
      id: Date.now() + i,
      name,
      score: 0,
      selected: true
    }));
    studentPasteInput.value = "";
    fetchStatusMsg.className = "fetch-status";
    fetchStatusMsg.textContent = `Imported ${names.length} students into Student Mode!`;
    fetchStatusMsg.classList.remove("hidden");
    renderLobbyParticipants();
  });

  loadSampleStudentsBtn.addEventListener("click", () => {
    state.students = FOUNDATION_26_STUDENTS.map((name, i) => ({
      id: Date.now() + i,
      name,
      score: 0,
      selected: true
    }));
    fetchStatusMsg.className = "fetch-status";
    fetchStatusMsg.textContent = `Loaded ${FOUNDATION_26_STUDENTS.length} students from CLASS 9 Foundation'26.`;
    fetchStatusMsg.classList.remove("hidden");
    renderLobbyParticipants();
  });

  fetchK10Btn.addEventListener("click", async () => {
    fetchStatusMsg.className = "fetch-status";
    fetchStatusMsg.textContent = "Connecting to finances.k10classes.com...";
    fetchStatusMsg.classList.remove("hidden");

    const endpoints = [
      "https://finances.k10classes.com/api/students",
      "https://finances.k10classes.com/students.json"
    ];

    let fetchedNames = null;
    for (const url of endpoints) {
      try {
        const res = await fetch(url, { mode: "cors" });
        if (res.ok) {
          const data = await res.json();
          const arr = Array.isArray(data) ? data : data.students || data.data || [];
          const names = arr
            .map((item) => (typeof item === "string" ? item : item.name || item.studentName || item.fullName))
            .filter(Boolean);
          if (names.length > 0) {
            fetchedNames = names;
            break;
          }
        }
      } catch (_err) {
        // Expected if portal requires sign-in or blocks cross-origin requests
      }
    }

    if (fetchedNames) {
      state.students = fetchedNames.map((name, i) => ({
        id: Date.now() + i,
        name,
        score: 0
      }));
      fetchStatusMsg.textContent = `Fetched ${fetchedNames.length} students from finances.k10classes.com!`;
      renderLobbyParticipants();
    } else {
      fetchStatusMsg.className = "fetch-status warn";
      fetchStatusMsg.textContent =
        "finances.k10classes.com requires sign-in or blocks cross-origin API access. Copy & paste student names in the box below and click Import.";
    }
  });

  // ==================== START QUIZ ====================
  startQuizBtn.addEventListener("click", () => {
    const participants = getParticipants();
    if (participants.length === 0) return;

    state.timerDuration = parseInt(timerSelectEl.value, 10);
    participants.forEach((p) => (p.score = 0));
    state.activeParticipantId = participants[0].id;
    state.deck = QUESTIONS.filter((q) => state.selectedSectors.has(q.sector));
    state.currentIndex = 0;
    state.questionStates = {};

    if (state.playMode === "student") {
      scoreboardHintEl.textContent = "Student Mode — Click a student or use Random/Next Student (50% timer on pass):";
      studentTurnControlsEl.classList.remove("hidden");
    } else {
      scoreboardHintEl.textContent = "Group Mode — Click a group to select for scoring:";
      studentTurnControlsEl.classList.add("hidden");
    }

    switchScreen("quiz");
    renderScoreboard();
    renderQuestion();
    sfx.playQuestionStart();
  });

  function selectParticipantOnStage(participantId) {
    const changed = participantId !== state.activeParticipantId;
    state.activeParticipantId = participantId;
    renderScoreboard();
    updateAwardButton();

    if (changed && state.playMode === "student" && state.timerDuration > 0) {
      const q = state.deck[state.currentIndex];
      const qs = q ? getQState(q.id) : null;
      if (qs && !qs.answerRevealed) {
        const halfTime = Math.max(1, Math.ceil(state.timerDuration * 0.5));
        resetAndStartTimer(halfTime);
      }
    }
  }

  // ==================== SCOREBOARD ====================
  function renderScoreboard() {
    const participants = getParticipants();
    scoreboardCardsEl.innerHTML = "";
    participants.forEach((p) => {
      const isActive = p.id === state.activeParticipantId;
      const card = document.createElement("div");
      card.className = `group-score-card ${isActive ? "active-group" : ""}`;
      card.innerHTML = `
        <div class="group-name-wrap">
          <span class="group-label">${p.name}</span>
          <span class="group-turn-tag">${isActive ? "★ On Hot Seat" : "Click to select"}</span>
        </div>
        <div class="group-points">${p.score}</div>
      `;
      card.addEventListener("click", () => {
        selectParticipantOnStage(p.id);
      });
      scoreboardCardsEl.appendChild(card);
    });
    updateAwardButton();
  }

  randomStudentBtn.addEventListener("click", () => {
    const list = getParticipants();
    if (list.length <= 1) return;
    const others = list.filter((s) => s.id !== state.activeParticipantId);
    const pick = others[Math.floor(Math.random() * others.length)];
    selectParticipantOnStage(pick.id);
  });

  nextStudentBtn.addEventListener("click", () => {
    const list = getParticipants();
    if (list.length === 0) return;
    const idx = list.findIndex((s) => s.id === state.activeParticipantId);
    const nextIdx = (idx + 1) % list.length;
    selectParticipantOnStage(list[nextIdx].id);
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

    currentSectorLabelEl.textContent = `${sector.icon} ${sector.name}`;
    qCounterEl.textContent = `Q ${state.currentIndex + 1} / ${state.deck.length}`;
    qSourceBadgeEl.textContent = q.source;
    qSectorChipEl.textContent = `${sector.chapter} • ${sector.name}`;
    questionTextEl.textContent = q.question;

    if (qs.optionsShown) {
      pointsModeBadgeEl.className = "points-badge mode-5";
      pointsModeTextEl.textContent = "5 POINTS • WITH OPTIONS";
      optionsLockedBannerEl.classList.add("hidden");
      optionsGridEl.classList.remove("masked");
      lifeline5050Btn.classList.remove("hidden");
      lifeline5050Btn.disabled = qs.eliminatedIndices.length > 0 || qs.answerRevealed;
    } else {
      pointsModeBadgeEl.className = "points-badge mode-10";
      pointsModeTextEl.textContent = "10 POINTS • DIRECT ANSWER";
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
        <span class="option-text">${qs.optionsShown ? optText : "Option " + letters[idx] + " (Hidden)"}</span>
      `;

      btn.disabled = !qs.optionsShown || qs.answerRevealed || qs.eliminatedIndices.includes(idx);
      btn.addEventListener("click", () => {
        qs.lockedOption = idx;
        sfx.playLock();
        renderQuestion();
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
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    const pts = qs.optionsShown ? 5 : 10;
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
    stopTimer();

    if (qs.optionsShown && qs.lockedOption !== null && qs.lockedOption !== q.correctIndex) {
      sfx.playWrong();
    } else {
      sfx.playCorrect();
    }
    renderQuestion();
  });

  awardPointsBtn.addEventListener("click", () => {
    const q = state.deck[state.currentIndex];
    const qs = getQState(q.id);
    if (qs.awardedTo) return;

    const pts = qs.optionsShown ? 5 : 10;
    const active = getActiveParticipant();
    active.score += pts;
    qs.awardedTo = { id: active.id, points: pts };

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
      }
    }, 1000);
  }

  timerToggleBtn.addEventListener("click", () => {
    state.timerPaused = !state.timerPaused;
    timerToggleBtn.textContent = state.timerPaused ? "▶" : "⏸";
    if (state.timerPaused) sfx.pauseTickLoop();
    else sfx.resumeTickLoop();
  });

  timerResetBtn.addEventListener("click", () => {
    resetAndStartTimer(state.timerDuration);
  });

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
      const statusIcon = qs.answerRevealed ? "✓" : qs.optionsShown ? "5pt" : "10pt";
      btn.textContent = `Q${idx + 1} [${statusIcon}] — ${q.question.slice(0, 42)}...`;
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
      document.title = `${val} — Class 9 Physics`;
    });
  }

  document.querySelectorAll("input[data-audio-key]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        sfx.setCustomAudio(input.dataset.audioKey, file);
      }
    });
  });

  // Boot
  renderLobbySectors();
  renderLobbyParticipants();
})();
