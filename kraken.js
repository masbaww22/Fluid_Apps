/* =========================================================== */
/*                   SISTEM DUEL VS KRAKEN                    */
/* =========================================================== */

// Deklarasi Global untuk semua fungsi utama
(function () {
  "use strict";

  window.krakenDuelState = {
    active: false,
    currentRound: 0,
    playerHealth: 100,
    krakenHealth: 100,
    playerScore: 0,
    krakenScore: 0,
    currentQuestion: null,
    questions: [],
    gameCompleted: false,
  };

  window.startKrakenDuel = function () {
    console.log("🐙 Starting Kraken Duel...");

    window.krakenDuelState = {
      active: true,
      currentRound: 0,
      playerHealth: 100,
      krakenHealth: 100,
      playerScore: 0,
      krakenScore: 0,
      questions: window.krakenDuelState.questions,
      currentQuestion: null,
      gameCompleted: false,
    };

    showKrakenDuelScene();
    startNextRound();
  };

  window.initKrakenDuelSystem = function () {
    console.log("🐙 Initializing Kraken Duel System...");
    loadKrakenQuestions();
    initKrakenDuelButton();
  };

  window.initKrakenDuelButton = function () {
    console.log("🔍 Mencari tombol Kraken Duel...");

    const duelBtn = document.getElementById("krakenDuelBtn");

    if (duelBtn) {
      console.log("✅ Tombol Kraken Duel ditemukan!", duelBtn);

      const newDuelBtn = duelBtn.cloneNode(true);
      duelBtn.parentNode.replaceChild(newDuelBtn, duelBtn);

      newDuelBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        console.log("🐙 Tombol Kraken Duel diklik!");
        startKrakenDuel();
      });

      newDuelBtn.style.display = "block";
      newDuelBtn.disabled = false;
      newDuelBtn.style.opacity = "1";
      newDuelBtn.style.pointerEvents = "auto";

      console.log("✅ Tombol Kraken Duel diinisialisasi ulang!");
    } else {
      console.log("❌ Tombol Kraken Duel TIDAK ditemukan di DOM");
      setTimeout(initKrakenDuelButton, 500);
    }
  };

  window.loadKrakenQuestions = function () {
    window.krakenDuelState.questions = [
      {
        id: 1,
        question:
          "Tekanan hidrostatis pada kedalaman 20 meter di air laut (ρ=1025 kg/m³) adalah...",
        options: [
          { id: "A", text: "200,900 Pa", correct: true },
          { id: "B", text: "150,000 Pa", correct: false },
          { id: "C", text: "250,500 Pa", correct: false },
          { id: "D", text: "180,300 Pa", correct: false },
        ],
        explanation: "P = ρ × g × h = 1025 × 9.8 × 20 = 200,900 Pa",
      },
      {
        id: 2,
        question: "Hukum Pascal menjelaskan bahwa...",
        options: [
          {
            id: "A",
            text: "Tekanan diteruskan sama besar ke segala arah dalam fluida",
            correct: true,
          },
          {
            id: "B",
            text: "Gaya apung sama dengan berat fluida yang dipindahkan",
            correct: false,
          },
          {
            id: "C",
            text: "Tekanan berkurang dengan bertambahnya kecepatan",
            correct: false,
          },
          {
            id: "D",
            text: "Volume gas berbanding terbalik dengan tekanan",
            correct: false,
          },
        ],
        explanation:
          "Hukum Pascal: tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah",
      },
      {
        id: 3,
        question:
          "Kapal dengan massa 50,000 kg mengapung di air laut. Volume air yang dipindahkan adalah...",
        options: [
          { id: "A", text: "48.78 m³", correct: true },
          { id: "B", text: "52.15 m³", correct: false },
          { id: "C", text: "45.25 m³", correct: false },
          { id: "D", text: "55.80 m³", correct: false },
        ],
        explanation: "V = m/ρ = 50,000 / 1025 = 48.78 m³",
      },
      {
        id: 4,
        question: "Gaya apung yang dialami benda sebanding dengan...",
        options: [
          { id: "A", text: "Berat fluida yang dipindahkan", correct: true },
          { id: "B", text: "Massa benda", correct: false },
          { id: "C", text: "Volume benda", correct: false },
          { id: "D", text: "Kedalaman benda", correct: false },
        ],
        explanation:
          "Hukum Archimedes: gaya apung = berat fluida yang dipindahkan",
      },
      {
        id: 5,
        question: "Tekanan atmosfer standar di permukaan laut adalah...",
        options: [
          { id: "A", text: "101,325 Pa", correct: true },
          { id: "B", text: "100,000 Pa", correct: false },
          { id: "C", text: "95,000 Pa", correct: false },
          { id: "D", text: "110,000 Pa", correct: false },
        ],
        explanation: "1 atm = 101,325 Pascal",
      },
    ];
    console.log(
      `🐙 Loaded ${window.krakenDuelState.questions.length} Kraken duel questions`
    );
  };

  window.saveKrakenVictory = function () {
    const krakenStats = JSON.parse(
      localStorage.getItem("sfl_krakenStats") || "{}"
    );

    krakenStats.victories = (krakenStats.victories || 0) + 1;
    krakenStats.totalRounds =
      (krakenStats.totalRounds || 0) + window.krakenDuelState.currentRound;
    krakenStats.correctAnswers =
      (krakenStats.correctAnswers || 0) + window.krakenDuelState.playerScore;
    krakenStats.lastVictory = new Date().toLocaleString();
    krakenStats.highestScore = Math.max(
      krakenStats.highestScore || 0,
      window.krakenDuelState.playerScore
    );

    localStorage.setItem("sfl_krakenStats", JSON.stringify(krakenStats));
    console.log("🏆 Kraken victory saved:", krakenStats);
  };

  window.getKrakenStats = function () {
    return JSON.parse(localStorage.getItem("sfl_krakenStats") || "{}");
  };

  window.resetKrakenStats = function () {
    localStorage.removeItem("sfl_krakenStats");
    console.log("🔄 Kraken stats reset");
  };

  window.initializeKrakenSystem = function () {
    console.log("🎮 Initializing Kraken Duel System...");

    loadKrakenCSS();

    // 2. Load questions
    loadKrakenQuestions();

    // 3. Initialize button
    initKrakenDuelButton();

    // 4. Integrasi dengan sistem yang ada
    integrateKrakenWithExistingSystems();

    console.log("✅ Kraken system initialized!");
  };

  window.debugKrakenSystem = function () {
    console.log("🐛 DEBUG KRAKEN SYSTEM:");
    console.log("- Tombol exists:", !!document.getElementById("krakenDuelBtn"));
    console.log(
      "- Kraken questions:",
      window.krakenDuelState?.questions?.length || 0
    );

    const btn = document.getElementById("krakenDuelBtn");
    if (btn) {
      console.log("- Tombol style:", {
        display: btn.style.display,
        opacity: btn.style.opacity,
        pointerEvents: btn.style.pointerEvents,
        disabled: btn.disabled,
      });
    }
  };

  window.integrateKrakenWithExistingSystems = function () {
    console.log("🔗 Integrating Kraken with existing systems...");

    if (window.fullAdventureReset) {
      const originalFullAdventureReset = window.fullAdventureReset;
      window.fullAdventureReset = function () {
        originalFullAdventureReset();
        resetKrakenStats();
        console.log("🔄 Kraken stats reset");
      };
    }
  };

  window.ensureKrakenButtonExists = function () {
    const existingBtn = document.getElementById("krakenDuelBtn");
    if (!existingBtn) {
      console.log("🛠️ Membuat tombol Kraken Duel...");

      const battleSection = document.getElementById("battleQuiz");
      const homeSection = document.getElementById("home");

      let container = battleSection || homeSection;

      if (container) {
        const duelBtn = document.createElement("button");
        duelBtn.id = "krakenDuelBtn";
        duelBtn.className = "btn treasure-btn";
        duelBtn.innerHTML = "🐙 Duel vs Kraken";
        duelBtn.style.margin = "10px";
        duelBtn.style.padding = "12px 20px";
        duelBtn.style.fontSize = "16px";

        const header = container.querySelector(".section-header");
        if (header) {
          header.after(duelBtn);
        } else {
          container.prepend(duelBtn);
        }

        console.log("✅ Tombol Kraken Duel dibuat!");

        duelBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          console.log("🐙 Tombol Kraken Duel diklik!");
          startKrakenDuel();
        });
      }
    }
  };

  function showKrakenDuelScene() {
    const popup = ensurePopupContainer();
    popup.setAttribute("aria-hidden", "false");

    const titleEl = document.getElementById("popupTitle");
    const bodyEl = document.getElementById("popupBody");

    if (!titleEl || !bodyEl) return;

    titleEl.innerHTML = `<strong>🐙 DUEL MELAWAN KRAKEN! 🐙</strong>`;
    bodyEl.innerHTML = `
            <div id="battleQuizContainer">
                <div class="kraken-duel-container">
                    <div class="kraken-duel-header">
                        <div class="duel-title">PERTARUNGAN ILMU FLUIDA</div>
                        <div class="duel-subtitle">Jawab pertanyaan dengan benar untuk mengalahkan Kraken!</div>

                    </div>

                    <div class="battle-status">
                        <div class="combatant player-combatant">
                            <div class="combatant-avatar">🏴‍☠️</div>
                            <div class="combatant-info">
                                <div class="combatant-name">Bajak Laut</div>
                                <div class="combatant-stats">
                                    <span class="stat-score">Score: <span id="playerScore">0</span></span>
                                </div>
                                <div class="health-container">
                                    <div class="health-bar">
                                        <div class="health-fill player-health" style="width: 100%">
                                            <div class="health-text">100/100</div>
                                            <div class="health-glow"></div>
                                        </div>
                                    </div>
                                   
                                </div>
                            </div>
                        </div>

                       <div class="vs-section">
                            <div class="sword-circle">
                            </div>
                            <div class="battle-effects">
                                <div class="effect-pulse"></div>
                                <div class="effect-ring"></div>
                            </div>
                        </div>

                        <div class="combatant kraken-combatant">
                            <div class="combatant-avatar">🐙</div>
                            <div class="combatant-info">
                                <div class="combatant-name">Kraken</div>
                                <div class="combatant-stats">
                                    <span class="stat-score">Score: <span id="krakenScore">0</span></span>
                                </div>
                                <div class="health-container">
                                    <div class="health-bar">
                                        <div class="health-fill kraken-health" style="width: 100%">
                                         <div class="health-text">100/100</div>
                                            <div class="health-glow"></div>
                                        </div>
                                    </div>
                                   
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="question-area" id="krakenQuestionArea">
                        <div class="question-box" id="krakenQuestionBox">
                            <div class="question-header">
                                <div class="question-number">QUESTION <span id="questionNum">1</span></div>
                                <div class="timer-container">
                                    <div class="timer-circle">
                                        <div class="timer-fill"></div>
                                        <span class="timer-text">30</span>
                                    </div>
                                </div>
                            </div>
                            <div class="loading-text">Memuat pertanyaan...</div>
                        </div>
                    </div>

                    <div class="action-area" id="krakenActionArea">
                        <button class="btn kraken-action-btn pulse-animation" id="startRoundBtn">
                            🎯 MULAI ROUND PERTAMA
                        </button>
                    </div>

                    <div class="battle-log-container">
                        <div class="log-header">
                            <span class="log-title">📜 BATTLE LOG</span>
                            <span class="log-subtitle">Live updates dari pertarungan</span>
                        </div>
                        <div class="battle-log" id="krakenBattleLog">
                            <div class="log-entry system-message">
                                <span class="log-icon">🌊</span>
                                <span class="log-text">Kraken muncul dari kedalaman lautan! Siapkan ilmu fluida statismu!</span>
                                <span class="log-time">00:00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

    const startRoundBtn = document.getElementById("startRoundBtn");
    if (startRoundBtn) {
      startRoundBtn.addEventListener("click", startNextRound);
      startRoundBtn.style.display = "block";
    }
  }

  function startNextRound() {
    if (window.krakenDuelState.gameCompleted) return;

    window.krakenDuelState.currentRound++;
    const currentRound = window.krakenDuelState.currentRound;

    const roundElement = document.getElementById("currentRound");
    if (roundElement) {
      roundElement.textContent = currentRound;
    }

    const questionNumElement = document.getElementById("questionNum");
    if (questionNumElement) {
      questionNumElement.textContent = currentRound;
    }

    const availableQuestions = window.krakenDuelState.questions.filter(
      (q) => !window.krakenDuelState.usedQuestions?.includes(q.id)
    );

    if (availableQuestions.length === 0) {
      endKrakenDuel(true);
      return;
    }

    const randomQuestion =
      availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    window.krakenDuelState.currentQuestion = randomQuestion;

    displayKrakenQuestion(randomQuestion);
    addBattleLog(`🎯 Round ${currentRound} dimulai!`, "system");

    if (!window.krakenDuelState.usedQuestions) {
      window.krakenDuelState.usedQuestions = [];
    }
    window.krakenDuelState.usedQuestions.push(randomQuestion.id);
  }

  function displayKrakenQuestion(question) {
    const questionBox = document.getElementById("krakenQuestionBox");
    const actionArea = document.getElementById("krakenActionArea");

    if (!questionBox || !actionArea) return;

    questionBox.innerHTML = `
            <div class="question-header">
                <div class="question-number">QUESTION <span id="questionNum">${
                  window.krakenDuelState.currentRound
                }</span></div>
                <div class="timer-container">
                    <div class="timer-circle">
                        <div class="timer-fill"></div>
                        <span class="timer-text">30</span>
                    </div>
                </div>
            </div>
            <div class="question-content">
                <div class="question-text">${question.question}</div>
                <div class="options-grid">
                    ${question.options
                      .map(
                        (option) => `
                        <button class="option-btn kraken-option" data-option="${option.id}" data-correct="${option.correct}">
                            <div class="option-content">
                                <span class="option-label">${option.id}</span>
                                <span class="option-text">${option.text}</span>
                                <span class="option-arrow">→</span>
                            </div>
                            <div class="option-hover-effect"></div>
                        </button>
                    `
                      )
                      .join("")}
                </div>
            </div>
        `;

    actionArea.innerHTML = `
            <div class="timer-info">
                <span class="timer-icon">⏱️</span>
                <span class="timer-message">Pilih jawaban dalam <span class="countdown">30</span> detik!</span>
            </div>
        `;

    const optionButtons = questionBox.querySelectorAll(".kraken-option");
    optionButtons.forEach((btn) => {
      btn.addEventListener("click", handleKrakenAnswer);
      btn.addEventListener("mouseenter", function () {
        this.classList.add("hover-effect");
      });
      btn.addEventListener("mouseleave", function () {
        this.classList.remove("hover-effect");
      });
    });

    startKrakenTimer();
  }

  function handleKrakenAnswer(event) {
    if (window.krakenDuelState.gameCompleted) return;

    const selectedBtn = event.currentTarget;
    const isCorrect = selectedBtn.getAttribute("data-correct") === "true";
    const question = window.krakenDuelState.currentQuestion;

    const allOptions = document.querySelectorAll(".kraken-option");
    allOptions.forEach((btn) => {
      btn.disabled = true;
      btn.style.pointerEvents = "none";

      if (btn.getAttribute("data-correct") === "true") {
        btn.classList.add("correct-answer");
        setTimeout(() => {
          btn.classList.add("glow-effect");
        }, 300);
      } else if (btn === selectedBtn && !isCorrect) {
        btn.classList.add("wrong-answer");
        setTimeout(() => {
          btn.classList.add("shake-effect");
        }, 300);
      }
    });

    // Animasi khusus untuk jawaban yang dipilih
    selectedBtn.classList.add("selected-answer");

    // Update scores
    const playerScoreElement = document.getElementById("playerScore");
    const krakenScoreElement = document.getElementById("krakenScore");

    if (isCorrect) {
      const damage = 20 + Math.floor(Math.random() * 10);
      window.krakenDuelState.krakenHealth = Math.max(
        0,
        window.krakenDuelState.krakenHealth - damage
      );
      window.krakenDuelState.playerScore++;

      if (playerScoreElement)
        playerScoreElement.textContent = window.krakenDuelState.playerScore;

      addBattleLog(
        `✅ BENAR! Kamu memberikan ${damage} damage ke Kraken!`,
        "player"
      );
      addBattleLog(
        `💥 Kraken menerima ${damage} damage! Sisa HP: ${window.krakenDuelState.krakenHealth}`,
        "kraken"
      );

      // Animasi damage ke Kraken
      const krakenAvatar = document.querySelector(
        ".kraken-combatant .combatant-avatar"
      );
      if (krakenAvatar) {
        krakenAvatar.classList.add("take-damage");
        setTimeout(() => krakenAvatar.classList.remove("take-damage"), 500);
      }
    } else {
      const damage = 15 + Math.floor(Math.random() * 8);
      window.krakenDuelState.playerHealth = Math.max(
        0,
        window.krakenDuelState.playerHealth - damage
      );
      window.krakenDuelState.krakenScore++;

      if (krakenScoreElement)
        krakenScoreElement.textContent = window.krakenDuelState.krakenScore;

      addBattleLog(`❌ SALAH! Kraken memberikan ${damage} damage!`, "kraken");
      addBattleLog(
        `💔 Kamu menerima ${damage} damage! Sisa HP: ${window.krakenDuelState.playerHealth}`,
        "player"
      );
      addBattleLog(`💡 Penjelasan: ${question.explanation}`, "system");

      // Animasi damage ke player
      const playerAvatar = document.querySelector(
        ".player-combatant .combatant-avatar"
      );
      if (playerAvatar) {
        playerAvatar.classList.add("take-damage");
        setTimeout(() => playerAvatar.classList.remove("take-damage"), 500);
      }
    }

    updateHealthBars();

    // Animasi update health bar
    const healthBars = document.querySelectorAll(".health-fill");
    healthBars.forEach((bar) => bar.classList.add("health-update"));
    setTimeout(() => {
      healthBars.forEach((bar) => bar.classList.remove("health-update"));
    }, 1000);

    setTimeout(() => {
      if (window.krakenDuelState.playerHealth <= 0) {
        endKrakenDuel(false);
      } else if (window.krakenDuelState.krakenHealth <= 0) {
        endKrakenDuel(true);
      } else if (window.krakenDuelState.currentRound >= 5) {
        endKrakenDuel(
          window.krakenDuelState.playerScore >
            window.krakenDuelState.krakenScore
        );
      } else {
        const actionArea = document.getElementById("krakenActionArea");
        if (actionArea) {
          actionArea.innerHTML = `
                        <button class="btn kraken-action-btn pulse-animation" id="nextRoundBtn">
                            ⏭️ LANJUT KE ROUND ${
                              window.krakenDuelState.currentRound + 1
                            }
                        </button>
                    `;
          const nextRoundBtn = document.getElementById("nextRoundBtn");
          if (nextRoundBtn) {
            nextRoundBtn.addEventListener("click", startNextRound);
          }
        }
      }
    }, 2500);
  }

  function updateHealthBars() {
    const playerHealthBar = document.querySelector(".player-health");
    const krakenHealthBar = document.querySelector(".kraken-health");
    const playerHealthText = document.querySelector(
      ".player-combatant .health-text"
    );
    const krakenHealthText = document.querySelector(
      ".kraken-combatant .health-text"
    );

    if (playerHealthBar && playerHealthText) {
      playerHealthBar.style.width = `${window.krakenDuelState.playerHealth}%`;
      playerHealthText.textContent = `${window.krakenDuelState.playerHealth}/100`;

      // Update color based on health
      if (window.krakenDuelState.playerHealth < 30) {
        playerHealthBar.style.background =
          "linear-gradient(90deg, #ef4444 0%, #dc2626 100%)";
      } else if (window.krakenDuelState.playerHealth < 60) {
        playerHealthBar.style.background =
          "linear-gradient(90deg, #f59e0b 0%, #d97706 100%)";
      }
    }

    if (krakenHealthBar && krakenHealthText) {
      krakenHealthBar.style.width = `${window.krakenDuelState.krakenHealth}%`;
      krakenHealthText.textContent = `${window.krakenDuelState.krakenHealth}/100`;

      // Update color based on health
      if (window.krakenDuelState.krakenHealth < 30) {
        krakenHealthBar.style.background =
          "linear-gradient(90deg, #ef4444 0%, #991b1b 100%)";
      } else if (window.krakenDuelState.krakenHealth < 60) {
        krakenHealthBar.style.background =
          "linear-gradient(90deg, #dc2626 0%, #b91c1c 100%)";
      }
    }
  }

  function addBattleLog(message, type = "system") {
    const battleLog = document.getElementById("krakenBattleLog");
    if (!battleLog) return;

    const time = new Date();
    const timeString = `${time.getMinutes().toString().padStart(2, "0")}:${time
      .getSeconds()
      .toString()
      .padStart(2, "0")}`;

    const icons = {
      system: "🌊",
      player: "⚔️",
      kraken: "🐙",
      victory: "🏆",
      defeat: "💀",
    };

    const logEntry = document.createElement("div");
    logEntry.className = `log-entry ${type}-message`;
    logEntry.innerHTML = `
            <span class="log-icon">${icons[type] || "📝"}</span>
            <span class="log-text">${message}</span>
            <span class="log-time">${timeString}</span>
        `;

    battleLog.appendChild(logEntry);
    battleLog.scrollTop = battleLog.scrollHeight;

    // Animasi masuk
    logEntry.style.opacity = "0";
    logEntry.style.transform = "translateY(10px)";
    setTimeout(() => {
      logEntry.style.opacity = "1";
      logEntry.style.transform = "translateY(0)";
      logEntry.style.transition = "all 0.3s ease";
    }, 10);
  }

  function startKrakenTimer() {
    let timeLeft = 30;
    const timerElement = document.querySelector(".timer-text");
    const countdownElement = document.querySelector(".countdown");
    const timerFill = document.querySelector(".timer-fill");

    const timerInterval = setInterval(() => {
      timeLeft--;

      if (timerElement) timerElement.textContent = timeLeft;
      if (countdownElement) countdownElement.textContent = timeLeft;
      if (timerFill) {
        const percentage = (timeLeft / 30) * 100;
        timerFill.style.height = `${percentage}%`;

        // Update color based on time
        if (timeLeft < 10) {
          timerFill.style.background = "#ef4444";
          timerElement.style.color = "#ef4444";
        } else if (timeLeft < 20) {
          timerFill.style.background = "#f59e0b";
          timerElement.style.color = "#f59e0b";
        }
      }

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        handleTimeUp();
      }
    }, 1000);

    window.krakenTimer = timerInterval;
  }

  function handleTimeUp() {
    if (window.krakenDuelState.gameCompleted) return;

    addBattleLog("⏰ Waktu habis! Kraken menyerang!", "system");

    const damage = 10 + Math.floor(Math.random() * 5);
    window.krakenDuelState.playerHealth = Math.max(
      0,
      window.krakenDuelState.playerHealth - damage
    );
    window.krakenDuelState.krakenScore++;

    const krakenScoreElement = document.getElementById("krakenScore");
    if (krakenScoreElement)
      krakenScoreElement.textContent = window.krakenDuelState.krakenScore;

    addBattleLog(
      `⏰ Waktu habis! Kraken memberikan ${damage} damage!`,
      "kraken"
    );
    updateHealthBars();

    setTimeout(() => {
      if (window.krakenDuelState.playerHealth <= 0) {
        endKrakenDuel(false);
      } else if (window.krakenDuelState.currentRound >= 5) {
        endKrakenDuel(
          window.krakenDuelState.playerScore >
            window.krakenDuelState.krakenScore
        );
      } else {
        const actionArea = document.getElementById("krakenActionArea");
        if (actionArea) {
          actionArea.innerHTML = `
                        <button class="btn kraken-action-btn pulse-animation" id="nextRoundBtn">
                            ⏭️ LANJUT KE ROUND ${
                              window.krakenDuelState.currentRound + 1
                            }
                        </button>
                    `;
          const nextRoundBtn = document.getElementById("nextRoundBtn");
          if (nextRoundBtn) {
            nextRoundBtn.addEventListener("click", startNextRound);
          }
        }
      }
    }, 2000);
  }

  function endKrakenDuel(playerWon) {
    clearInterval(window.krakenTimer);
    window.krakenDuelState.gameCompleted = true;

    const actionArea = document.getElementById("krakenActionArea");
    const questionBox = document.getElementById("krakenQuestionBox");

    if (actionArea && questionBox) {
      if (playerWon) {
        addBattleLog(
          "🎉 VICTORY! Kamu berhasil mengalahkan Kraken!",
          "victory"
        );
        questionBox.innerHTML = `
                    <div class="victory-screen">
                        <div class="confetti-container">
                            <div class="confetti"></div>
                            <div class="confetti"></div>
                            <div class="confetti"></div>
                            <div class="confetti"></div>
                            <div class="confetti"></div>
                        </div>
                        <div class="victory-content">
                            <div class="trophy-icon">🏆</div>
                            <div class="victory-title">KAMU MENANG!</div>
                            <div class="victory-subtitle">Kraken berhasil dikalahkan dengan ilmu fluida statis!</div>
                            <div class="victory-stats">
                                <div class="victory-stat">
                                    <span class="stat-label">Skor Akhir</span>
                                    <span class="stat-value">${window.krakenDuelState.playerScore} - ${window.krakenDuelState.krakenScore}</span>
                                </div>
                                <div class="victory-stat">
                                    <span class="stat-label">Round Dimainkan</span>
                                    <span class="stat-value">${window.krakenDuelState.currentRound}</span>
                                </div>
                                <div class="victory-stat">
                                    <span class="stat-label">HP Tersisa</span>
                                    <span class="stat-value">${window.krakenDuelState.playerHealth}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
      } else {
        addBattleLog("💀 DEFEAT! Kraken terlalu kuat!", "defeat");
        questionBox.innerHTML = `
                    <div class="defeat-screen">
                        <div class="defeat-content">
                            <div class="skull-icon">💀</div>
                            <div class="defeat-title">KAMU KALAH!</div>
                            <div class="defeat-subtitle">Kraken berhasil mengalahkanmu!</div>
                            <div class="defeat-stats">
                                <div class="defeat-stat">
                                    <span class="stat-label">Skor Akhir</span>
                                    <span class="stat-value">${window.krakenDuelState.playerScore} - ${window.krakenDuelState.krakenScore}</span>
                                </div>
                                <div class="defeat-stat">
                                    <span class="stat-label">Round Bertahan</span>
                                    <span class="stat-value">${window.krakenDuelState.currentRound}</span>
                                </div>
                                <div class="defeat-stat">
                                    <span class="stat-label">Pelajari Lagi</span>
                                    <span class="stat-value">Fluida Statis</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
      }

      actionArea.innerHTML = `
                <div class="results-actions">
                    <button class="btn result-btn return-btn" id="closeDuelBtn">
                        🗺️ KEMABALI
                    </button>
                    <button class="btn result-btn rematch-btn" id="rematchBtn">
                        🔄 TANTANG LAGI
                    </button>
                </div>
            `;

      const closeBtn = document.getElementById("closeDuelBtn");
      const rematchBtn = document.getElementById("rematchBtn");
      const shareBtn = document.getElementById("shareBtn");

      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          closeMateriPopup();
        });
      }

      if (rematchBtn) {
        rematchBtn.addEventListener("click", startKrakenDuel);
      }

      if (shareBtn) {
        shareBtn.addEventListener("click", () => {
          if (navigator.share) {
            navigator.share({
              title: "Saya mengalahkan Kraken!",
              text: `Saya baru saja mengalahkan Kraken dengan skor ${window.krakenDuelState.playerScore}-${window.krakenDuelState.krakenScore} dalam ${window.krakenDuelState.currentRound} round!`,
              url: window.location.href,
            });
          } else {
            navigator.clipboard.writeText(
              `Saya mengalahkan Kraken! Skor: ${window.krakenDuelState.playerScore}-${window.krakenDuelState.krakenScore} dalam ${window.krakenDuelState.currentRound} round!`
            );
            alert("Link kemenangan disalin ke clipboard!");
          }
        });
      }

      if (playerWon) {
        saveKrakenVictory();
      }
    }
  }

  window.syncKrakenProgressWithMainSystem = function () {
    console.log("🔄 Syncing Kraken progress with main system...");

    const krakenStats = getKrakenStats();
    const mainProgress = JSON.parse(
      localStorage.getItem("sfl_islandProgress") || "{}"
    );

    if (krakenStats.victories > 0 && mainProgress.completedIslands < 6) {
      console.log("🎁 Player telah mengalahkan Kraken! Memberikan bonus...");
      showKrakenVictoryReward(krakenStats);
    }
  };

  function showKrakenVictoryReward(stats) {
    if (window.showPirateAlert) {
      showPirateAlert({
        emoji: "🏆",
        title: "Kraken Master!",
        message: `Kamu telah mengalahkan Kraken ${stats.victories} kali!<br>
                         <strong>Pencapaian Terbuka:</strong><br>
                         • 🐙 Kraken Slayer<br>
                         • ⚔️ ${stats.highestScore} High Score<br>
                         • 🎯 ${stats.correctAnswers} Jawaban Benar`,
        showCancel: false,
        confirmText: "Lanjutkan Petualangan!",
      });
    }
  }
   
  // Initialize on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeKrakenSystem);
  } else {
    setTimeout(initializeKrakenSystem, 1000);
  }
})();

function loadKrakenCSS() {
    if (!document.getElementById('kraken-duel-css')) {
        const link = document.createElement('link');
        link.id = 'kraken-duel-css';
        link.rel = 'stylesheet';
        link.href = 'kraken.css'; 
        document.head.appendChild(link);  // <-- INI YANG KURANG
        console.log('✅ Kraken CSS loaded from external file');
    }
}