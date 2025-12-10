/* =========================================================== */
/*                   ANIMASI AWAL PETUALANGAN                 */
/* =========================================================== */

function initWelcomeAnimation() {
  const welcomeScreen = document.getElementById("welcome-animation");
  const shipScreen = document.getElementById("ship-animation");
  const startButton = document.querySelector(".start-button");
  const mainContent = document.querySelector(".page-bg");
  if (!welcomeScreen || !shipScreen || !startButton || !mainContent) {
    console.log("Elemen animasi tidak ditemukan, lanjut ke konten utama");
    mainContent.style.display = "block";
    return;
  }
  mainContent.style.display = "none";
  startButton.addEventListener("click", function () {
    welcomeScreen.style.opacity = "0";

    setTimeout(() => {
      welcomeScreen.style.display = "none";
      shipScreen.style.display = "flex";

      startShipJourneyAnimation();
    }, 1000);
  });
}

function startShipJourneyAnimation() {
  const shipEmoji = document.querySelector(".ship-emoji");
  const loadingText = document.querySelector(".ship-loading-text");
  const mainContent = document.querySelector(".page-bg");
  const shipScreen = document.getElementById("ship-animation");

  if (!shipEmoji) return;

  shipEmoji.style.left = "-100px";
  shipEmoji.style.animation = "none";

  setTimeout(() => {
    shipEmoji.style.animation =
      "sailShip 6s linear forwards, shipFloating 2s ease-in-out infinite";

    if (loadingText) {
      const messages = [
        "Memuat peta petualangan...",
        "Mempersiapkan harta karun...",
        "Menyiapkan awak kapal...",
        "Hampir sampai...",
      ];

      let messageIndex = 0;
      const messageInterval = setInterval(() => {
        if (messageIndex < messages.length) {
          loadingText.textContent = messages[messageIndex];
          messageIndex++;
        } else {
          clearInterval(messageInterval);
        }
      }, 1500);
    }

    createShipWake();

    setTimeout(() => {
      shipScreen.style.display = "none";
      mainContent.style.display = "block";

      showPirateAlert({
        emoji: "⚓",
        title: "Selamat Datang di Petualangan Fluida!",
        message:
          "Siap menjelajahi lautan ilmu fluida statis? Pilih peta petualangan untuk memulai!",
        showCancel: false,
        confirmText: "Ayo Berlayar!",
      });
    }, 6000);
  }, 500);
}

function createShipWake() {
  const shipContainer = document.querySelector(".ship-container");
  if (!shipContainer) return;

  const existingWake = shipContainer.querySelector(".ship-wake");
  if (existingWake) {
    existingWake.remove();
  }

  const wake = document.createElement("div");
  wake.className = "ship-wake";
  wake.innerHTML = "~~~";
  wake.style.cssText = `
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 24px;
        color: rgba(255, 255, 255, 0.7);
        animation: wakeAnimation 1s ease-in-out infinite;
        z-index: 5;
    `;

  shipContainer.appendChild(wake);
}

function addShipAnimationStyles() {
  if (document.getElementById("ship-animation-styles")) return;

  const style = document.createElement("style");
  style.id = "ship-animation-styles";
  style.textContent = `
        /* ANIMASI KAPAL PETA */
        .ship-moving {
            animation: shipBounce 0.5s ease-in-out infinite !important;
        }
        
        @keyframes shipBounce {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-5px) rotate(-2deg); }
        }
        
        #pirateShip {
            transition: all 2s ease-in-out !important;
            z-index: 1000 !important;
        }
        
        /* Wake effect untuk kapal bergerak */
        .ship-wake-moving {
            position: absolute;
            bottom: -15px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 20px;
            color: rgba(255, 255, 255, 0.8);
            animation: wakeMove 0.8s ease-in-out infinite;
            z-index: 999;
        }
        
        @keyframes wakeMove {
            0%, 100% { opacity: 0.3; transform: translateX(-50%) scale(0.8); }
            50% { opacity: 0.8; transform: translateX(-50%) scale(1.1); }
        }
    `;

  document.head.appendChild(style);
}
addShipAnimationStyles();

/* =========================================================== */
/*           SISTEM PROGRESS MINI GAME PER PULAU              */
/* =========================================================== */

window.islandGameProgress = {
  1: { completed: false, score: 0 },
  2: { completed: false, score: 0 },
  3: { completed: false, score: 0 },
  4: { completed: false, score: 0 },
  5: { completed: false, score: 0 },
  6: { completed: false, score: 0 },
};

window.currentIslandGame = null;

function syncProgressOnLoad() {
  console.log("🔄 Synchronizing progress on load...");

  if (!window.adventureState || !window.islandGameProgress) return;

  const completedGames = Object.values(window.islandGameProgress).filter(
    (game) => game.completed
  ).length;

  if (completedGames > 0) {
    const newCurrentIsland = Math.min(
      Math.max(window.adventureState.currentIsland, completedGames + 1),
      6
    );

    if (newCurrentIsland !== window.adventureState.currentIsland) {
      window.adventureState.currentIsland = newCurrentIsland;

      window.adventureState.completedIslands = Math.min(completedGames, 6);

      const progress = {
        currentIsland: window.adventureState.currentIsland,
        completedIslands: window.adventureState.completedIslands,
        adventureStarted: window.adventureState.adventureStarted,
      };
      localStorage.setItem("sfl_islandProgress", JSON.stringify(progress));

      console.log("✅ Progress disinkronisasi:", progress);
    }
  }

  if (
    window.adventureState.currentIsland > 6 ||
    window.adventureState.completedIslands > 6
  ) {
    console.warn("⚠️ Invalid island progress detected, fixing...");
    window.adventureState.currentIsland = Math.min(
      window.adventureState.currentIsland,
      6
    );
    window.adventureState.completedIslands = Math.min(
      window.adventureState.completedIslands,
      6
    );

    const fixedProgress = {
      currentIsland: window.adventureState.currentIsland,
      completedIslands: window.adventureState.completedIslands,
      adventureStarted: window.adventureState.adventureStarted,
    };
    localStorage.setItem("sfl_islandProgress", JSON.stringify(fixedProgress));
    console.log("✅ Fixed invalid progress:", fixedProgress);
  }
}

function loadIslandGameProgress() {
  const savedProgress = localStorage.getItem("sfl_islandGameProgress");
  if (savedProgress) {
    const parsedProgress = JSON.parse(savedProgress);
    window.islandGameProgress = {
      ...window.islandGameProgress,
      ...parsedProgress,
    };
  }
  console.log("📊 Progress mini game dimuat:", window.islandGameProgress);
}

function saveIslandGameProgress() {
  localStorage.setItem(
    "sfl_islandGameProgress",
    JSON.stringify(window.islandGameProgress)
  );
  console.log("💾 Progress mini game disimpan:", window.islandGameProgress);
}

function isCurrentIslandGameCompleted() {
  const currentIsland = window.adventureState?.currentIsland || 1;
  const validIsland = Math.min(Math.max(currentIsland, 1), 6);

  if (currentIsland > 6) {
    console.warn(
      `⚠️ Current island ${currentIsland} > 6, using island 6 instead`
    );
  }

  const completed = window.islandGameProgress[validIsland]?.completed || false;
  console.log(
    `🔍 Cek status game pulau ${validIsland} (original: ${currentIsland}): ${
      completed ? "SELESAI" : "BELUM"
    }`
  );
  return completed;
}

function completeCurrentIslandGame(score = 0) {
  let currentIsland =
    window.adventureState?.currentIsland || window.currentIslandGame || 1;

  currentIsland = Math.min(currentIsland, 6);

  console.log(
    `🎯 Menyelesaikan game pulau ${currentIsland} dengan score: ${score}`
  );

  if (!window.islandGameProgress[currentIsland]?.completed) {
    window.islandGameProgress[currentIsland] = {
      completed: true,
      score: score,
    };

    console.log(`✅ Game pulau ${currentIsland} selesai pertama kali!`);
     if (typeof refreshPuzzleMenu === 'function') {
      console.log(`🔄 Triggering Puzzle Chamber refresh for island ${currentIsland}`);
      // Debounce refresh untuk menghindari multiple calls
      clearTimeout(window._puzzleRefreshAfterGame);
      window._puzzleRefreshAfterGame = setTimeout(() => {
        refreshPuzzleMenu();
      }, 300);
    }
    
    if (
      window.adventureState &&
      currentIsland === window.adventureState.currentIsland
    ) {
      completeIslandProgress(currentIsland);
    }
 saveIslandGameProgress();

    console.log("🔄 MEMPERBARUI UI REAL-TIME SETELAH GAME SELESAI...");
    updateFinalScoreDisplay();
    console.log("✅ Game completed, progress:", window.islandGameProgress);

    if (currentIsland === 6) {
      setTimeout(() => {
        showPirateAlert({
          emoji: "🎉",
          title: "Mini Game Pulau 6 Selesai!",
          message:
            "Kamu berhasil menyelesaikan mini game terakhir!<br><br>🎮 <strong>Mini Game: Selesai</strong><br>🏆 <strong>Ujian Akhir: Terbuka</strong><br><br>Sekarang saatnya mengikuti ujian akhir!",
          showCancel: false,
          confirmText: "Mulai Ujian Akhir",
        }).then(() => {
          startFinalExam();
        });
      }, 500);
    }

    setTimeout(() => {
      updateNextIslandButton();
      updateVisitIslandButton();
      updateFinalExamButton();
    }, 100);
  } else {
    console.log(
      `🔒 Game pulau ${currentIsland} sudah selesai, tidak bisa main lagi!`
    );

    showPirateAlert({
      emoji: "🔒",
      title: "Game Sudah Selesai!",
      message: `Kamu sudah menyelesaikan game di pulau ini! ${
        currentIsland === 6
          ? "Silakan lanjutkan ke ujian akhir."
          : "Lanjutkan ke pulau berikutnya."
      }`,
      showCancel: false,
      confirmText: currentIsland === 6 ? "Ke Ujian Akhir" : "Lanjutkan",
    });

    return;
  }
}

function completeIslandProgress(islandNumber) {
  console.log(`🏝️ Completing island ${islandNumber} progress`);

  if (islandNumber > 6) {
    console.error("❌ ERROR: Island number cannot be greater than 6");
    islandNumber = 6;
  }

  const currentIslandEl = document.querySelector(
    `.island[data-island="${islandNumber}"]`
  );
  if (currentIslandEl) {
    currentIslandEl.classList.remove("active");
    currentIslandEl.classList.add("completed");
  }

  window.adventureState.completedIslands = Math.min(
    Math.max(window.adventureState.completedIslands, islandNumber), 6 
  );

  if (islandNumber < 6) {
    window.adventureState.currentIsland = Math.min(islandNumber + 1, 6);
    const nextIslandEl = document.querySelector(
      `.island[data-island="${window.adventureState.currentIsland}"]`
    );
    if (nextIslandEl) {
      nextIslandEl.classList.remove("locked");
      nextIslandEl.classList.add("active");
    }

    console.log(
      `🚀 MOVING SHIP to island ${window.adventureState.currentIsland}`
    );

    setTimeout(() => {
      updateShipPosition();
      console.log("✅ Ship position updated after island completion");
    }, 100);
  } else {
    console.log("🎓 Pulau 6 selesai - petualangan utama completed");
    window.adventureState.currentIsland = 6;
  }

  const finalCurrentIsland = Math.min(window.adventureState.currentIsland, 6);
  const finalCompletedIslands = Math.min(
    window.adventureState.completedIslands,
    6
  );

  const progress = {
    currentIsland: finalCurrentIsland,
    completedIslands: finalCompletedIslands,
    adventureStarted: true,
  };
  localStorage.setItem("sfl_islandProgress", JSON.stringify(progress));

  console.log("💾 Island progress saved:", progress);

  setTimeout(() => {
    updateAdventureStatus();
    updateFinalScoreDisplay();
    renderSeparateProgress();
    renderProgress();
    updateProgressCircleWithFinalScore();

    const scores = calculateFinalScore();
    console.log("📊 Final scores calculated after island completion:", scores);
    console.log("🏝️ Island progress score:", scores.islands);

    const circleBar = document.getElementById("circleBar");
    const circleText = document.getElementById("circleText");

    if (circleBar) {
      circleBar.setAttribute("stroke-dasharray", `${scores.final}, 100`);
      console.log("🎯 Circle bar updated to:", scores.final);
    }

    if (circleText) {
      circleText.textContent = `${scores.final}%`;
      console.log("🎯 Circle text updated to:", scores.final + "%");
    }
  }, 200);

  console.log("✅ Island progress updated:", progress);
}

function updateNextIslandButton() {
  const currentIsland = window.adventureState?.currentIsland || 1;
  const validIsland = Math.min(currentIsland, 6);
  const gameCompleted = isCurrentIslandGameCompleted();
  console.log(
    `🔄 Update tombol untuk pulau ${validIsland} (original: ${currentIsland}), game selesai: ${gameCompleted}`
  );

  const nextButtons = document.querySelectorAll(".next-island-btn");
  nextButtons.forEach((button) => {
    if (gameCompleted && validIsland < 6) {
      button.disabled = false;
      button.innerHTML = "⏭️ Lanjut ke Pulau Berikutnya";
      button.classList.remove("btn-disabled");
      button.classList.add("pirate-btn");
      button.style.pointerEvents = "auto";
    } else {
      button.disabled = true;
      button.innerHTML =
        validIsland >= 6
          ? "🎓 Petualangan Selesai!"
          : "🔒 Selesaikan Mini Game Dulu";
      button.classList.remove("pirate-btn");
      button.classList.add("btn-disabled");
      button.style.pointerEvents = "none";
    }
  });
}

function updateVisitIslandButton() {
  const currentIsland = window.adventureState?.currentIsland || 1;
  const gameCompleted = isCurrentIslandGameCompleted();
  const visitBtn = document.getElementById("visitIslandBtn");

  if (!visitBtn) return;

  console.log(
    `🔄 Update tombol kunjungi pulau ${currentIsland}, game selesai: ${gameCompleted}`
  );

  if (gameCompleted && currentIsland < 6) {
    visitBtn.innerHTML = "⏭️ Lanjut ke Pulau Berikutnya";
    visitBtn.classList.remove("btn-disabled");
    visitBtn.classList.add("pirate-btn");
    visitBtn.disabled = false;
  } else {
    visitBtn.innerHTML = "🎮 Kunjungi Pulau & Mainkan Game";
    visitBtn.classList.remove("btn-disabled");
    visitBtn.classList.add("pirate-btn");
    visitBtn.disabled = false;
    visitBtn.classList.remove("btn-disabled");
  }
}

function openIslandContentWithValidation(islandNumber) {
  const popup = ensurePopupContainer();
  popup.setAttribute("aria-hidden", "false");

  const titleEl = document.getElementById("popupTitle");
  const bodyEl = document.getElementById("popupBody");

  if (!titleEl || !bodyEl) return;

  const islandData = getIslandData(islandNumber);

  titleEl.innerHTML = `<strong>${islandData.title}</strong>`;
  bodyEl.innerHTML = "";

  const guideSection = create("div", { class: "popup-section" });
  guideSection.innerHTML = `
        <div style="display:flex;align-items:center;gap:15px;margin-bottom:20px;padding:15px;background:rgba(139,69,19,0.2);border-radius:12px;border:2px solid #ffd700;">
            <div style="font-size:3em">${islandData.guide.emoji}</div>
            <div>
                <div style="font-size:18px;font-weight:bold;color:#ffd700;">${islandData.guide.name}</div>
                <div style="color:#fff;font-style:italic;">"${islandData.guide.message}"</div>
            </div>
        </div>
    `;
  bodyEl.appendChild(guideSection);

  const gameStatusSection = create("div", { class: "popup-section" });
  const gameCompleted =
    window.islandGameProgress[islandNumber]?.completed || false;
  const gameScore = window.islandGameProgress[islandNumber]?.score || 0;

  gameStatusSection.innerHTML = `
        <div style="padding:12px;border-radius:8px;background:rgba(255,255,255,0.1);margin-bottom:15px;">
            <h4 style="color:#ffd700;margin-bottom:8px;">🎮 Status Tantangan Pulau</h4>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span>${
                  gameCompleted ? "✅ Selesai" : "❌ Belum Selesai"
                }</span>
                ${
                  gameCompleted
                    ? `<span style="color:#fbbf24;">⭐ ${gameScore} Poin Game</span>`
                    : ""
                }
            </div>
        </div>
    `;
  bodyEl.appendChild(gameStatusSection);

  const materiSection = create("div", { class: "popup-section" });
  materiSection.innerHTML = `
        <h4 style="color:#ffd700;border-bottom:2px solid #ffd700;padding-bottom:8px;">📚 Materi Pembelajaran</h4>
        <div style="color:#fff;line-height:1.6;padding:15px;background:rgba(255,255,255,0.05);border-radius:10px;">
            ${islandData.materi}
        </div>
    `;
  bodyEl.appendChild(materiSection);

  const gameSection = create("div", { class: "popup-section" });
  gameSection.innerHTML = `
        <h4 style="color:#ffd700;border-bottom:2px solid #ffd700;padding-bottom:8px;">🎮 Tantangan Pulau</h4>
        <div style="color:#fff;line-height:1.6;padding:15px;background:rgba(255,255,255,0.05);border-radius:10px;">
            ${islandData.gameDescription}
        </div>
    `;
  bodyEl.appendChild(gameSection);

  const actionSection = create("div", {
    class: "popup-section",
    style: "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;",
  });

  const startGameBtn = create("button", {
    class: "btn treasure-btn",
    style: "padding:12px 20px;font-size:16px;",
    html: "🎮 Mulai Mini Game",
  });

  startGameBtn.addEventListener("click", () => {
    closeMateriPopup();
    openIslandMiniGameWithCompletion(islandNumber);
  });

  actionSection.appendChild(startGameBtn);
  if (
    islandNumber === window.adventureState.currentIsland &&
    islandNumber < 6
  ) {
    const gameCompleted = isCurrentIslandGameCompleted();
    const nextIslandBtn = create("button", {
      class: gameCompleted
        ? "btn pirate-btn"
        : "btn btn-disabled next-island-btn",
      style: "padding:12px 20px;font-size:16px;",
      html: gameCompleted
        ? "⏭️ Lanjut ke Pulau Berikutnya"
        : "🔒 Selesaikan Mini Game Dulu",
      disabled: !gameCompleted,
    });

    nextIslandBtn.addEventListener("click", () => {
      if (gameCompleted) {
        closeMateriPopup();
        completeIslandWithAnimationEnhanced(islandNumber);
      } else {
        showPirateAlert({
          emoji: "🎮",
          title: "Selesaikan Game Dulu!",
          message:
            "Kamu harus menyelesaikan mini game di pulau ini sebelum melanjutkan ke pulau berikutnya!",
          showCancel: false,
          confirmText: "Mainkan Game",
        }).then(() => {
          openIslandMiniGameWithCompletion(islandNumber);
        });
      }
    });

    actionSection.appendChild(nextIslandBtn);
  }

  if (islandNumber === 6) {
    const finalExamBtn = create("button", {
      class: "btn treasure-btn",
      style: "padding:12px 20px;font-size:16px;",
      html: "🏆 Ujian Akhir",
    });

    finalExamBtn.addEventListener("click", () => {
      startFinalExam(); 
    });

    actionSection.appendChild(finalExamBtn);
  }

  bodyEl.appendChild(actionSection);
}

function openIslandMiniGameWithCompletion(islandNumber) {
  const topicMap = {
    1: "Tekanan Hidrostatis",
    2: "Hukum Pascal",
    3: "Hukum Archimedes",
    4: "Viskositas",
    5: "Tegangan Permukaan",
    6: "Aplikasi dalam Kehidupan",
  };

  const topic = topicMap[islandNumber];
  if (topic) {
    window.gameModeActive = true;
    window.currentIslandGame = islandNumber;

    const gameCompleted =
      window.islandGameProgress[islandNumber]?.completed || false;

    if (gameCompleted) {
      showPirateAlert({
        emoji: "🔒",
        title: "Game Sudah Selesai!",
        message: `Kamu sudah menyelesaikan game di pulau ini! Lanjutkan ke pulau berikutnya.`,
        showCancel: false,
        confirmText: "Lanjut ke Pulau Berikutnya",
      });
      return; 
    } else {
      openMiniGame(topic);
    }
  }
}

function completeIslandWithAnimationEnhanced(islandNumber) {
  console.log(`🚀 START Island completion for island ${islandNumber}`);

  if (!isCurrentIslandGameCompleted() && islandNumber < 6) {
    showPirateAlert({
      emoji: "🎮",
      title: "Selesaikan Game Dulu!",
      message:
        "Kamu harus menyelesaikan mini game di pulau ini sebelum melanjutkan!",
      showCancel: false,
      confirmText: "Mainkan Game",
    }).then(() => {
      openIslandMiniGameWithCompletion(islandNumber);
    });
    return;
  }

  closeMateriPopup();

  console.log(`🎯 Proceeding with island ${islandNumber} completion`);

  if (isCurrentIslandGameCompleted()) {
    completeIslandProgress(islandNumber);
    console.log(`🔄 Island progress completed, ship should move automatically`);
    setTimeout(() => {
      if (islandNumber < 6) {
        console.log(`📖 Opening island ${islandNumber + 1}`);
        openIslandContentWithValidation(islandNumber + 1);
        setTimeout(() => {
          updateFinalScoreDisplay();
          renderSeparateProgress();
        }, 500);
      }
    }, 2000);
  }
}

function enhanceVisitIslandButton() {
  const visitBtn = document.getElementById("visitIslandBtn");
  if (visitBtn) {
    visitBtn.replaceWith(visitBtn.cloneNode(true));
    const newVisitBtn = document.getElementById("visitIslandBtn");

    newVisitBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (!window.adventureState.adventureStarted) {
        showPirateAlert({
          emoji: "⛵",
          title: "Mulai Petualangan Dulu!",
          message:
            'Kamu harus memulai petualangan terlebih dahulu sebelum mengunjungi pulau! Klik tombol "Mulai Petualangan" untuk memulai.',
          showCancel: false,
          confirmText: "Mulai Petualangan",
        }).then(() => {
          const startBtn = document.getElementById("startAdventureBtn");
          startBtn.scrollIntoView({ behavior: "smooth" });
          startBtn.focus();
        });
        return;
      }

     
      const activeIsland = document.querySelector(".island.active");
      if (activeIsland) {
        const islandNum = parseInt(activeIsland.getAttribute("data-island"));
        const gameCompleted = isCurrentIslandGameCompleted();

        console.log(
          `Klik tombol kunjungi: pulau ${islandNum}, game selesai: ${gameCompleted}`
        );

        if (this.textContent.includes("Lanjut") && !gameCompleted) {
          showPirateAlert({
            emoji: "🎮",
            title: "Selesaikan Game Dulu!",
            message:
              "Kamu harus menyelesaikan mini game di pulau ini sebelum melanjutkan ke pulau berikutnya!",
            showCancel: false,
            confirmText: "Mainkan Game",
          }).then(() => {
            openIslandContentWithValidation(islandNum);
          });
          return;
        }

        if (
          this.textContent.includes("Lanjut") &&
          islandNum < 6 &&
          gameCompleted
        ) {
          completeIslandWithAnimationEnhanced(islandNum);
        } else {
         
          openIslandContentWithValidation(islandNum);
        }
      } else {
        showPirateAlert({
          emoji: "🔒",
          title: "Tidak Ada Pulau Aktif!",
          message: "Semua pulau sudah selesai atau petualangan belum dimulai!",
          showCancel: false,
          confirmText: "Mengerti",
        });
      }
    });
  }
}

function enhanceTakeRewardFunction() {
 
  const originalTakeReward = window.takeReward;

  if (originalTakeReward) {
    window.takeReward = function () {
      const result = originalTakeReward.apply(this, arguments);
      if (window.gameState && window.gameState.gameCompleted) {
        const currentIsland =
          window.currentIslandGame || window.adventureState?.currentIsland || 1;
        const treasureValue = window.gameState.currentTreasure?.value || 100;

        completeCurrentIslandGame(treasureValue);

        updateNextIslandButton();
        updateVisitIslandButton();

        console.log(
          `🎯 Mini game pulau ${currentIsland} selesai! Score: ${treasureValue}`
        );
      }

      return result;
    };
  }
}

function enhanceGoToNextIsland() {
  const originalGoToNextIsland = window.goToNextIsland;

  if (originalGoToNextIsland) {
    window.goToNextIsland = function () {
      
      if (
        window.gameState &&
        window.gameState.gameCompleted &&
        window.currentIslandGame
      ) {
        const currentIsland = window.currentIslandGame;
        const treasureValue = window.gameState.currentTreasure?.value || 100;

        completeCurrentIslandGame(treasureValue);
        updateNextIslandButton();
        updateVisitIslandButton();
      }

    
      return originalGoToNextIsland.apply(this, arguments);
    };
  }
}

function enhanceResetFunction() {
  const originalFullAdventureReset = window.fullAdventureReset;

  if (originalFullAdventureReset) {
    window.fullAdventureReset = function () {
      
      originalFullAdventureReset();

      
      window.islandGameProgress = {
        1: { completed: false, score: 0 },
        2: { completed: false, score: 0 },
        3: { completed: false, score: 0 },
        4: { completed: false, score: 0 },
        5: { completed: false, score: 0 },
        6: { completed: false, score: 0 },
      };
      saveIslandGameProgress();

    
      updateNextIslandButton();
      updateVisitIslandButton();
      renderSeparateProgress();

      setTimeout(() => {
        updateFinalExamButton();
        console.log("🔄 Status lock Pulau 6 direset");
      }, 500);
      console.log("🔄 Progress mini game direset");
    };
  }
}

function initIslandGameSystem() {
  console.log("🎮 Initializing island game system...");
  
  console.log("📊 Current game progress:", window.islandGameProgress);

 
  enhanceTakeRewardFunction();
  enhanceVisitIslandButton();
  enhanceResetFunction();
  enhanceGoToNextIsland();


  if (window.openIslandContent) {
    window.originalOpenIslandContent = window.openIslandContent;
    window.openIslandContent = openIslandContentWithValidation;
  }

 
  if (window.openIslandMiniGame) {
    window.originalOpenIslandMiniGame = window.openIslandMiniGame;
    window.openIslandMiniGame = openIslandMiniGameWithCompletion;
  }

  
  if (window.completeIslandWithAnimation) {
    window.originalCompleteIslandWithAnimation =
      window.completeIslandWithAnimation;
    window.completeIslandWithAnimation = completeIslandWithAnimationEnhanced;
  }

 
  setInterval(() => {
    updateNextIslandButton();
    updateVisitIslandButton();
  }, 1000);

 
  initPulau6LockSystem();
  console.log("✅ Sistem mini game diinisialisasi dengan data yang ada");
}


const additionalCSS = `
.btn-disabled {
    background: linear-gradient(180deg, rgba(107, 114, 128, 0.4), rgba(75, 85, 99, 0.3)) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    border: 2px solid rgba(107, 114, 128, 0.6) !important;
    cursor: not-allowed !important;
    transform: none !important;
    pointer-events: none !important; /* TAMBAHKAN INI */
}

.btn-disabled:hover {
    transform: none !important;
    box-shadow: none !important;
}

/* TAMBAHKAN INI: Style untuk tombol yang seharusnya disabled */
.next-island-btn:disabled {
    background: linear-gradient(180deg, rgba(107, 114, 128, 0.4), rgba(75, 85, 99, 0.3)) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    border: 2px solid rgba(107, 114, 128, 0.6) !important;
    cursor: not-allowed !important;
    transform: none !important;
    pointer-events: none !important;
}
`;


function addGameSystemCSS() {
  if (document.getElementById("island-game-system-css")) return;

  const style = document.createElement("style");
  style.id = "island-game-system-css";
  style.textContent = additionalCSS;
  document.head.appendChild(style);
}

/* =========================================================== */
/*                   SISTEM INISIALISASI                      */
/* =========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 DOM Loaded - Memulai inisialisasi...");
  loadAllProgressData();
  validateInitialState();
  syncProgressOnLoad();
  initWelcomeAnimation();
  ensurePopupCSS();
  ensurePopupContainer();
  initNavigation();
  Quiz.init();
  attachMateriHandlers();
  attachGameHandlers();
  initPetaPetualangan();
  initCalculations();
  integrateKrakenDuelSystem();
 

  const battleBtn = document.getElementById("quizBattleBtn");
  if (battleBtn) {
    battleBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".page-section")
        .forEach((s) => s.classList.remove("active"));
      document.getElementById("battleQuiz").classList.add("active");
      startBattleQuiz();
    });
  }

  setTimeout(() => {
    // Inisialisasi Puzzle Chamber jika belum ada
    if (window.initializePuzzleChamber && typeof window.initializePuzzleChamber === 'function') {
      window.initializePuzzleChamber();
      console.log('✅ Puzzle Chamber diinisialisasi');
    }
    
    // Setup tombol Eksplorasi Pulau
    const puzzleBtn = document.getElementById('puzzleBtn');
    if (puzzleBtn && !puzzleBtn.hasAttribute('data-initialized')) {
      puzzleBtn.setAttribute('data-initialized', 'true');
      puzzleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('🧩 Puzzle button clicked from script.js');
        
        if (window.showPuzzleMenu) {
          window.showPuzzleMenu();
        } else {
          // Fallback
          showPirateAlert({
            emoji: "🧩",
            title: "Eksplorasi Pulau",
            message: "Memuat Puzzle Chamber...",
            showCancel: false,
            confirmText: "OK"
          });
        }
      });
    }
  }, 2000); // Delay 2 detik agar semua sistem siap

    setTimeout(() => {
    loadKrakenQuestions();
    ensureKrakenButtonExists();
    initKrakenDuelButton();
    integrateKrakenDuelSystem();
     initializeKrakenSystem();
  }, 2000);

  const resetBtn = document.getElementById("resetProgressBtn");
  const exportBtn = document.getElementById("exportBtn");

  resetBtn &&
    resetBtn.addEventListener("click", async () => {
      const confirmed = await showResetProgressAlert();
      if (!confirmed) return;

      fullAdventureReset();
      renderProgress();
      updateProgressCircleWithFinalScore();

      showPirateAlert({
        emoji: "🔄",
        title: "Harta Karun Dihapus!",
        message:
          "Semua pencapaian dan harta karun telah direset. Saatnya memulai petualangan baru!",
        showCancel: false,
        confirmText: "Mulai Petualangan Baru",
      });
    });

  exportBtn &&
    exportBtn.addEventListener("click", () => {
      const data = {
        summaries: JSON.parse(localStorage.getItem("sfl_summaries") || "[]"),
        records: JSON.parse(localStorage.getItem("sfl_records") || "[]"),
        islandProgress: JSON.parse(
          localStorage.getItem("sfl_islandProgress") || "[]"
        ),
        islandGameProgress: JSON.parse(
          localStorage.getItem("sfl_islandGameProgress") || "{}"
        ),
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "harta_bajak_laut.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  setTimeout(() => {
    addGameSystemCSS();
    initIslandGameSystem();
    updateNextIslandButton();
    updateVisitIslandButton();
    renderSeparateProgress();
  }, 500);
  

  renderProgress();

  const backBtn = document.getElementById("backBtn");
  if (backBtn) backBtn.style.display = "none";

  renderFinalScoreSummary();
  updateProgressCircleWithFinalScore();

  setTimeout(() => {
    addGameSystemCSS();
    initIslandGameSystem();
    updateNextIslandButton();
    updateVisitIslandButton();
    addPulau6LockCSS();
    initPulau6LockSystem();
    updateFinalExamButton();

    console.log("📊 Status Progress Setelah Load:");
    console.log("- Adventure State:", window.adventureState);
    console.log("- Island Game Progress:", window.islandGameProgress);
    console.log(
      "- Completed Games:",
      Object.values(window.islandGameProgress).filter((g) => g.completed).length
    );
  }, 500);

});

function loadAllProgressData() {
  console.log("📥 Loading semua data progress...");

  const savedProgress = localStorage.getItem("sfl_islandProgress");
  if (savedProgress) {
    const progress = JSON.parse(savedProgress);
    window.adventureState = {
      currentIsland: progress.currentIsland || 1,
      completedIslands: progress.completedIslands || 0,
      adventureStarted: progress.adventureStarted || false,
    };
    console.log("✅ Adventure state loaded:", window.adventureState);
  } else {
    window.adventureState = {
      currentIsland: 1,
      completedIslands: 0,
      adventureStarted: false,
    };
    console.log("⚠️ No adventure state found, using default");
  }

   const krakenStats = getKrakenStats();
    if (Object.keys(krakenStats).length > 0) {
        console.log("🐙 Kraken stats loaded:", krakenStats);
        
        // Optional: Trigger sync dengan main system
        setTimeout(() => {
            syncKrakenProgressWithMainSystem();
        }, 1000);
    }

  const savedGameProgress = localStorage.getItem("sfl_islandGameProgress");
  if (savedGameProgress) {
    window.islandGameProgress = JSON.parse(savedGameProgress);
    console.log("✅ Island game progress loaded:", window.islandGameProgress);
  }
  syncProgressOnLoad();
  console.log("📋 Summary Loaded:");
  console.log("- Completed Islands:", window.adventureState.completedIslands);
  console.log(
    "- Completed Games:",
    Object.values(window.islandGameProgress).filter((g) => g.completed).length
  );
  console.log("- Kraken Victories:", krakenStats.victories || 0);
}

function validateInitialState() {
  console.log("🔍 Validating initial state...");
  console.log("- Adventure State:", window.adventureState);
  console.log("- Island Game Progress:", window.islandGameProgress);

  if (window.adventureState && window.adventureState.currentIsland > 6) {
    console.warn("⚠️ Current island out of bounds, resetting to 1");
    window.adventureState.currentIsland = 1;
  }

  const completedGames = Object.values(window.islandGameProgress).filter(
    (game) => game.completed
  ).length;
  if (completedGames > 0 && window.adventureState) {
    const expectedCurrentIsland = Math.min(completedGames + 1, 6);
    if (window.adventureState.currentIsland !== expectedCurrentIsland) {
      console.log(
        `🔄 Syncing current island from ${window.adventureState.currentIsland} to ${expectedCurrentIsland}`
      );
      window.adventureState.currentIsland = expectedCurrentIsland;
    }
  }
}

function updateProgressCircleWithFinalScore() {
  const scores = calculateFinalScore();
  const circle = document.getElementById("circleBar");
  const circleText = document.getElementById("circleText");

  if (circle) {
    circle.setAttribute("stroke-dasharray", `${scores.final}, 100`);
  }
  if (circleText) {
    circleText.textContent = `${scores.final}%`;
  }

  const heading = document.getElementById("progressHeading");
  if (heading) {
    heading.textContent = `${scores.grade.emoji} ${scores.grade.text} (${scores.final}%)`;
    heading.style.color = scores.grade.color;
  }
}

/* =========================================================== */
/*                   SISTEM UTILITAS UMUM                      */
/* =========================================================== */

function el(selector) {
  return document.querySelector(selector);
}

function els(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function create(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  });
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (!c) return;
    if (typeof c === "string") node.appendChild(document.createTextNode(c));
    else node.appendChild(c);
  });
  return node;
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/* =========================================================== */
/*                SISTEM ALERT & POPUP BAJAK LAUT              */
/* =========================================================== */

function showPirateAlert(options) {
  return new Promise((resolve) => {
    const existingAlert = document.querySelector(".pirate-alert-overlay");
    if (existingAlert) {
      existingAlert.remove();
    }

    const overlay = document.createElement("div");
    overlay.className = "pirate-alert-overlay";

    const alertDiv = document.createElement("div");
    alertDiv.className = `pirate-alert ${options.type || ""}`;

    const emoji = options.emoji || "⚓";
    const title = options.title || "Peringatan Bajak Laut!";
    const message = options.message || "";
    const showCancel = options.showCancel || false;
    const confirmText = options.confirmText || "Ya";
    const cancelText = options.cancelText || "Tidak";

    alertDiv.innerHTML = `
            <div class="pirate-alert-emoji">${emoji}</div>
            <div class="pirate-alert-title">${title}</div>
            <div class="pirate-alert-message">${message}</div>
            <div class="pirate-alert-buttons">
                ${
                  showCancel
                    ? `<button class="pirate-alert-btn pirate-alert-cancel">${cancelText}</button>
                     <button class="pirate-alert-btn pirate-alert-confirm">${confirmText}</button>`
                    : `<button class="pirate-alert-btn pirate-alert-ok">${confirmText}</button>`
                }
            </div>
        `;

    overlay.appendChild(alertDiv);
    document.body.appendChild(overlay);

    const confirmBtn = alertDiv.querySelector(
      ".pirate-alert-confirm, .pirate-alert-ok"
    );
    const cancelBtn = alertDiv.querySelector(".pirate-alert-cancel");

    confirmBtn.addEventListener("click", () => {
      overlay.remove();
      resolve(true);
    });

    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        overlay.remove();
        resolve(false);
      });
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.remove();
        resolve(false);
      }
    });
  });
}

function showResetProgressAlert() {
  return showPirateAlert({
    emoji: "💀",
    title: "Hapus Semua Harta Karun?",
    message:
      "Apakah kamu yakin ingin menghapus SEMUA pencapaian dan harta karun yang sudah dikumpulkan? Tindakan ini tidak bisa dibatalkan!",
    showCancel: true,
    confirmText: "Ya, Hapus!",
    cancelText: "Batal",
  });
}

function showSelectAnswerAlert() {
  return showPirateAlert({
    emoji: "🎯",
    title: "Tunggu Dulu, Kapten!",
    message:
      "Kamu harus memilih jawaban terlebih dahulu sebelum melanjutkan petualangan!",
    type: "pirate-warning",
    showCancel: false,
    confirmText: "Oke, Pilih Jawaban",
  });
}

function showQuizResultAlert(score, total) {
  return new Promise((resolve) => {
    console.log(
      "🔄 showQuizResultAlert dipanggil, score:",
      score,
      "total:",
      total
    );

    const percent = Math.round((score / total) * 100);
    let emoji, title, message;

    if (percent >= 80) {
      emoji = "🏆";
      title = "Luar Biasa!";
      message = `Kamu mendapatkan ${score} dari ${total} harta karun! (${percent}%)<br>Kamu benar-benar Kapten Legendaris!`;
    } else if (percent >= 60) {
      emoji = "💎";
      title = "Hebat!";
      message = `Kamu mendapatkan ${score} dari ${total} harta karun! (${percent}%)<br>Teruslah berlayar!`;
    } else if (percent >= 40) {
      emoji = "💰";
      title = "Bagus!";
      message = `Kamu mendapatkan ${score} dari ${total} harta karun! (${percent}%)<br>Masih ada yang perlu dipelajari.`;
    } else {
      emoji = "🪙";
      title = "Ayo Coba Lagi!";
      message = `Kamu mendapatkan ${score} dari ${total} harta karun! (${percent}%)<br>Jangan menyerah, bajak laut sejati!`;
    }

    const existingAlert = document.querySelector(".pirate-alert-overlay");
    if (existingAlert) {
      existingAlert.remove();
    }

    const overlay = document.createElement("div");
    overlay.className = "pirate-alert-overlay";

    const alertDiv = document.createElement("div");
    alertDiv.className = "pirate-alert pirate-success";

    alertDiv.innerHTML = `
            <div class="pirate-alert-emoji">${emoji}</div>
            <div class="pirate-alert-title">${title}</div>
            <div class="pirate-alert-message">${message}</div>
            <div class="pirate-alert-buttons">
                <button class="pirate-alert-btn pirate-alert-ok" id="quizAlertOkBtn">Lanjutkan Petualangan</button>
            </div>
        `;

    overlay.appendChild(alertDiv);
    document.body.appendChild(overlay);

    console.log("✅ Alert ditampilkan di DOM");

    const handleClose = () => {
      console.log("🔴 Tombol alert diklik, menutup alert...");
      if (overlay.parentNode) {
        overlay.remove();
      }
      resolve(true);
      console.log("✅ Promise resolve dipanggil");
    };

    const okBtn = document.getElementById("quizAlertOkBtn");
    if (okBtn) {
      okBtn.addEventListener("click", handleClose);
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        handleClose();
      }
    });

    const handleKeydown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    document.addEventListener("keydown", handleKeydown);

    const cleanup = () => {
      document.removeEventListener("keydown", handleKeydown);
      if (okBtn) {
        okBtn.removeEventListener("click", handleClose);
      }
      overlay.removeEventListener("click", handleClose);
    };

    const originalResolve = resolve;
    resolve = (value) => {
      cleanup();
      originalResolve(value);
    };
  });
}

function ensurePopupContainer() {
  let popup = document.getElementById("materiPopup");
  if (!popup) {
    popup = create("div", {
      id: "materiPopup",
      class: "materi-popup",
      "aria-hidden": "true",
    });
    popup.innerHTML = `
      <div class="popup-content" role="dialog" aria-modal="true">
        <button class="close-popup" id="closePopup" title="Tutup">✖</button>
        <div id="popupTitle" class="popup-title"></div>
        <div id="popupBody" class="popup-body"></div>
      </div>
    `;
    document.body.appendChild(popup);
  }
  return popup;
}

function ensurePopupCSS() {
  const id = "sfl-popup-style";
  if (document.getElementById(id)) return;
  const style = create("style", { id });
  style.innerHTML = `
    .materi-popup { display:none; position:fixed; inset:0; background:rgba(0,0,0,0.7); align-items:center; justify-content:center; z-index:1000; }
    .materi-popup[aria-hidden="false"] { display:flex; }
    .popup-content { background: rgba(255,255,255,0.15); backdrop-filter: blur(15px); border-radius:18px; color:#fff; padding:24px; width:92%; max-width:700px; box-shadow:0 6px 24px rgba(0,0,0,0.4); }
    .close-popup { float:right; background:transparent; border:none; color:#fff; font-size:24px; cursor:pointer; }
    .popup-title { font-size:20px; font-weight:800; margin-bottom:8px; }
    .popup-body { max-height:70vh; overflow:auto; text-align:left; padding-right:6px; }
  `;
  document.head.appendChild(style);
}

/* =========================================================== */
/*                   SISTEM NAVIGASI                           */
/* =========================================================== */

function initNavigation() {
  const sections = document.querySelectorAll(".page-section");
  const backBtn = document.getElementById("backBtn");

  const pageStack = ["home"];

  function showSection(id, push = true) {
    console.log("Navigating to:", id);

    sections.forEach((s) => {
      s.classList.remove("active");
    });

    const targetSection = document.getElementById(id);
    if (targetSection) {
      targetSection.classList.add("active");
    }

    if (backBtn) {
      if (id === "home") {
        backBtn.style.display = "none";
      } else {
        backBtn.style.display = "inline-block";
      }
    }

    if (push) {
      pageStack.push(id);
    }

    console.log("Current stack:", pageStack);
  }

  function handleBack() {
    console.log("Back button clicked, stack:", pageStack);

    if (pageStack.length > 1) {
      pageStack.pop();
      const prevPage = pageStack[pageStack.length - 1];
      console.log("Going back to:", prevPage);
      showSection(prevPage, false);
    } else {
      showSection("home", false);
    }
  }

  function handleHome() {
    console.log("Home button clicked");
    showSection("home");
  }
  showSection("home", false);

  document.querySelectorAll(".card[data-target]").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const target = card.getAttribute("data-target");
      console.log("Card clicked, target:", target);

      if (target) {
        showSection(target);
      }
    });
  });

  document.querySelectorAll('[id*="homeBtn"]').forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      handleHome();
    });
  });

  document.querySelectorAll('[id*="backBtn"]').forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      handleBack();
    });
  });

  const puzzleBtn = document.getElementById('puzzleBtn');
  if (puzzleBtn) {
    // Hapus event listener lama jika ada
    const newPuzzleBtn = puzzleBtn.cloneNode(true);
    puzzleBtn.parentNode.replaceChild(newPuzzleBtn, puzzleBtn);
    
    // Tambahkan event listener baru
    document.getElementById('puzzleBtn').addEventListener('click', function(e) {
      e.preventDefault();
      console.log('🎮 Tombol Eksplorasi Pulau diklik dari script.js');
      
      // Gunakan fungsi dari puzzle.js jika sudah ada
      if (window.showPuzzleMenu && typeof window.showPuzzleMenu === 'function') {
        window.showPuzzleMenu();
      } else {
        // Jika belum ada, inisialisasi dulu
        console.log('⚠️ Puzzle Chamber belum siap, menginisialisasi...');
        if (window.initializePuzzleChamber && typeof window.initializePuzzleChamber === 'function') {
          window.initializePuzzleChamber();
          setTimeout(() => {
            if (window.showPuzzleMenu) window.showPuzzleMenu();
          }, 500);
        } else {
          // Fallback: alert
          alert('Fitur Eksplorasi Pulau akan segera tersedia!');
        }
      }
    });
    console.log('✅ Tombol Eksplorasi Pulau diatur di script.js');
  }

  const quizBattleBtn = document.getElementById("quizBattleBtn");
  if (quizBattleBtn) {
    quizBattleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showSection("battleQuiz");
    });
  }
  
}

/* =========================================================== */
/*                   SISTEM MATERI & POPUP                     */
/* =========================================================== */

function attachMateriHandlers() {
  ensurePopupCSS();
  const popup = ensurePopupContainer();
  const closeBtn = document.getElementById("closePopup");

  els(".materi-item").forEach((btn) => {
    btn.removeEventListener("click", btn._sflHandler);
    const handler = () => {
      const topic = btn.getAttribute("data-topic");
      if (window.gameModeActive) {
        openMiniGame(topic);
      } else {
        openMateriPopup(topic);
      }
    };
    btn.addEventListener("click", handler);
    btn._sflHandler = handler;
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      closeMateriPopup();
    });
  }

  popup.addEventListener("click", (e) => {
    if (e.target === popup) closeMateriPopup();
  });
}

function openMateriPopup(topic) {
  const data = materiData[topic];
  const popup = ensurePopupContainer();
  if (!data) return;
  popup.setAttribute("aria-hidden", "false");

  const titleEl = document.getElementById("popupTitle");
  const bodyEl = document.getElementById("popupBody");
  titleEl.innerHTML = `<strong>${data.title}</strong>`;
  bodyEl.innerHTML = "";

  const k = create("div", {
    class: "popup-section",
    html: `<h4>🏴‍☠️ Konsep Dasar</h4><div class="small-muted">${data.konsep}</div>`,
  });
  bodyEl.appendChild(k);

  const r = create("div", {
    class: "popup-section",
    html: `<h4>📐 Rumus</h4><div class="small-muted">${
      data.rumus || "-"
    }</div>`,
  });
  bodyEl.appendChild(r);

  const f = create("div", {
    class: "popup-section",
    html: `<h4>⚓ Faktor yang Mempengaruhi</h4><div class="small-muted">${
      data.faktor.length
        ? "<ul>" + data.faktor.map((x) => `<li>${x}</li>`).join("") + "</ul>"
        : "-"
    }</div>`,
  });
  bodyEl.appendChild(f);

  const simWrap = create("div", { class: "popup-section" });
  simWrap.appendChild(create("h4", { html: "🎮 Simulasi Interaktif" }));
  bodyEl.appendChild(simWrap);

  if (topic === "Tekanan Hidrostatis") buildHydrostaticSim(simWrap);
  else if (topic === "Hukum Pascal") buildPascalSim(simWrap);
  else if (topic === "Hukum Archimedes") buildArchimedesSim(simWrap);
  else if (topic === "Tegangan Permukaan") buildSurfaceTensionSim(simWrap);
  else if (topic === "Aplikasi dalam Kehidupan") buildAplikasiSim(simWrap);

  const contoh = create("div", {
    class: "popup-section",
    html: `<h4>🚢 Contoh di Kapal Bajak Laut</h4><div class="small-muted">${data.contoh}</div><div style="margin-top:8px;"><a href="${data.sumber}" target="_blank" style="color:#ffd700">📚 Baca sumber</a></div>`,
  });
  bodyEl.appendChild(contoh);

  const controls = create("div", { class: "popup-section" });
  const backBtn = create("button", {
    class: "btn pirate-btn",
    html: "⬅️ Kembali ke Peta",
  });
  backBtn.addEventListener("click", closeMateriPopup);
  controls.appendChild(backBtn);
  bodyEl.appendChild(controls);
}

function closeMateriPopup() {
  const popup = ensurePopupContainer();
  popup.setAttribute("aria-hidden", "true");

  const tid = popup.dataset.tid;
  if (tid) {
    try {
      clearInterval(Number(tid));
    } catch (e) {}
    delete popup.dataset.tid;
  }

  const bodyEl = document.getElementById("popupBody");
  if (bodyEl) bodyEl.innerHTML = "";
  const titleEl = document.getElementById("popupTitle");
  if (titleEl) titleEl.innerHTML = "";
}

/* =========================================================== */
/*                   SISTEM QUIZ & LATIHAN                     */
/* =========================================================== */

const Quiz = (function () {
  const state = {
    questions: [],
    index: 0,
    score: 0,
    attempts: 0,
    selected: null,
    records: [],
  };

  function loadSampleQuestions() {
    if (!localStorage.getItem("sfl_questions")) {
      const sample = [
        {
          id: 1,
          topic: "Tekanan Laut Dalam",
          q: "Seorang bajak laut menyelam ke kedalaman 10 m (ρ = 1000 kg/m³, g = 10 m/s²). Berapakah tekanan hidrostatic yang dialaminya?",
          choices: [
            { id: "A", text: "100.000 Pa" },
            { id: "B", text: "10.000 Pa" },
            { id: "C", text: "200.000 Pa" },
            { id: "D", text: "1.000 Pa" },
          ],
          answer: "A",
        },
        {
          id: 2,
          topic: "Hukum Katrol Kapal",
          q: "Jika kru kecil di kapal A menyebabkan gaya besar di kapal B pada sistem katrol, prinsip ini disebut?",
          choices: [
            { id: "A", text: "Hukum Pascal" },
            { id: "B", text: "Hukum Archimedes" },
            { id: "C", text: "Tegangan Permukaan" },
            { id: "D", text: "Konduksi" },
          ],
          answer: "A",
        },
        {
          id: 3,
          topic: "Hukum Apung Kapal",
          q: "Kapal terapung terjadi bila ...",
          choices: [
            { id: "A", text: "Gaya apung < berat" },
            { id: "B", text: "Gaya apung = berat" },
            { id: "C", text: "Gaya apung > berat" },
            { id: "D", text: "Tidak tahu" },
          ],
          answer: "B",
        },
        {
          id: 4,
          topic: "Tegangan Permukaan Laut",
          q: "Fenomena koin mengambang di air disebut?",
          choices: [
            { id: "A", text: "Koagulasi" },
            { id: "B", text: "Adhesi" },
            { id: "C", text: "Tegangan permukaan" },
            { id: "D", text: "Filtrasi" },
          ],
          answer: "C",
        },
        {
          id: 5,
          topic: "Aplikasi di Kapal",
          q: "Contoh penerapan hukum Pascal di kapal adalah ...",
          choices: [
            { id: "A", text: "Dongkrak hidrolik" },
            { id: "B", text: "Magnet" },
            { id: "C", text: "Penguapan" },
            { id: "D", text: "Difusi" },
          ],
          answer: "A",
        },
      ];
      localStorage.setItem("sfl_questions", JSON.stringify(sample));
    }
  }

  function init() {
    loadSampleQuestions();
    state.questions = JSON.parse(localStorage.getItem("sfl_questions") || "[]");
    state.index = 0;
    state.score = 0;
    state.attempts = 0;
    state.records = JSON.parse(localStorage.getItem("sfl_records") || "[]");

    renderQuestion();
    attachControls();
    updateStatus();
  }

  function attachControls() {
    const nextBtn = document.getElementById("nextBtn");
    const finishBtn = document.getElementById("finishBtn");
    nextBtn?.replaceWith(nextBtn.cloneNode(true));
    finishBtn?.replaceWith(finishBtn.cloneNode(true));
    const newNextBtn = document.getElementById("nextBtn");
    const newFinishBtn = document.getElementById("finishBtn");
    newNextBtn && newNextBtn.addEventListener("click", () => nextQuestion());
    newFinishBtn && newFinishBtn.addEventListener("click", () => finishQuiz());
  }

  function renderQuestion() {
    const q = state.questions[state.index];
    const card = document.getElementById("quizCard");
    if (!q) {
      card.innerHTML = "<p>Tidak ada tantangan.</p>";
      return;
    }

    let html = `<div style="margin-bottom:12px;font-weight:700;color:#ffd700">${q.topic}</div>`;
    html += `<div style="font-size:18px;margin-bottom:18px">${q.q}</div>`;
    html += '<div id="options">';
    q.choices.forEach((choice) => {
      html += `<div class="option" data-id="${choice.id}">${choice.id}. ${choice.text}</div>`;
    });
    html += "</div>";
    card.innerHTML = html;

    state.selected = null;

    setTimeout(() => {
      const options = document.querySelectorAll("#options .option");
      options.forEach((option) => {
        option.addEventListener("click", function () {
          options.forEach((opt) => opt.classList.remove("selected"));
          this.classList.add("selected");
          state.selected = this.getAttribute("data-id");
          console.log("Jawaban dipilih:", state.selected);
        });
      });
    }, 50);

    const isLastQuestion = state.index === state.questions.length - 1;

    document.getElementById("nextBtn").style.display = isLastQuestion
      ? "none"
      : "inline-block";
    document.getElementById("finishBtn").style.display = isLastQuestion
      ? "inline-block"
      : "none";

    updateProgressBar();
  }

  function nextQuestion() {
    handleAnswer(false);
  }


  function finishQuiz() {
    handleAnswer(true);
  }

  function handleAnswer(finish) {
    const q = state.questions[state.index];

    if (!state.selected) {
      showSelectAnswerAlert();
      return;
    }

    state.attempts++;
    const correct = state.selected === q.answer;
    if (correct) state.score++;

    const rec = {
      topic: q.topic,
      correct: correct ? 1 : 0,
      total: 1,
      date: new Date().toLocaleString(),
    };
    const records = JSON.parse(localStorage.getItem("sfl_records") || "[]");
    records.push(rec);
    localStorage.setItem("sfl_records", JSON.stringify(records));

    if (finish) {
      saveSummary();
      updateFinalScoreDisplay();

      showQuizResultAlert(state.score, state.attempts).then(() => {
        document
          .querySelectorAll(".page-section")
          .forEach((s) => s.classList.remove("active"));
        document.getElementById("home").classList.add("active");
        const backBtn = document.getElementById("backBtn");
        if (backBtn) backBtn.style.display = "none";
      });
      return;
    }

    state.index++;
    if (state.index >= state.questions.length) {
      saveSummary();
      updateFinalScoreDisplay();

      showQuizResultAlert(state.score, state.attempts).then(() => {
        document
          .querySelectorAll(".page-section")
          .forEach((s) => s.classList.remove("active"));
        document.getElementById("home").classList.add("active");
        const backBtn = document.getElementById("backBtn");
        if (backBtn) backBtn.style.display = "none";
      });
      return;
    }

    state.selected = null;
    renderQuestion();
    updateStatus();
  }

  function saveSummary() {
    const percent = Math.round(
      (state.score / Math.max(1, state.attempts)) * 100
    );
    const summaries = JSON.parse(localStorage.getItem("sfl_summaries") || "[]");
    summaries.push({
      date: new Date().toLocaleString(),
      score: state.score,
      total: state.attempts,
      percent,
    });
    localStorage.setItem("sfl_summaries", JSON.stringify(summaries));

    updateFinalScoreDisplay();
  }


  function updateStatus() {
    const qText = document.getElementById("qProgressText");
    const sText = document.getElementById("scoreText");
    if (qText)
      qText.innerText = `Tantangan ${state.index + 1} dari ${
        state.questions.length
      }`;
    if (sText) sText.innerText = `💰: ${state.score}/${state.attempts}`;
    updateProgressBar();
  }

  function updateProgressBar() {
    const fill = document.getElementById("barFill");
    if (!fill) return;
    const percent = Math.round(
      (state.score / Math.max(1, state.questions.length)) * 100
    );
    fill.style.width = percent + "%";
  }

  return { init, renderQuestion };
})();

/* =========================================================== */
/*                   SISTEM PROGRESS & STATS                   */
/* =========================================================== */

function renderProgress() {
  const summaries = JSON.parse(localStorage.getItem("sfl_summaries") || "[]");
  const records = JSON.parse(localStorage.getItem("sfl_records") || "[]");

  const quizRecords = records.filter(
    (record) =>
      !record.topic?.includes("Game") &&
      !record.topic?.includes("Mini Game") &&
      !record.treasure
  );

  let percent = 0;
  if (summaries.length > 0) {
    const avg = summaries.reduce((a, b) => a + b.percent, 0) / summaries.length;
    percent = Math.round(avg);
  } else if (quizRecords.length > 0) {
    const correct = quizRecords.reduce((a, b) => a + (b.correct || 0), 0);
    const tot = quizRecords.reduce((a, b) => a + (b.total || 1), 0);
    percent = Math.round((correct / tot) * 100);
  }

  const circle = document.getElementById("circleBar");
  const circleText = document.getElementById("circleText");
  const dash = percent + ", 100";
  if (circle) circle.setAttribute("stroke-dasharray", dash);
  if (circleText) circleText.textContent = percent + "%";

  const heading = document.getElementById("progressHeading");
  const summary = document.getElementById("progressSummary");

  if (summary) {
    if (percent >= 80)
      summary.textContent =
        "Luar biasa! Kamu sudah menguasai semua lautan ilmu fluida!";
    else if (percent >= 60)
      summary.textContent =
        "Hebat! Hampir semua harta karun berhasil dikumpulkan!";
    else if (percent >= 40)
      summary.textContent = "Bagus! Terus eksplorasi pulau-pulau yang tersisa.";
    else if (percent >= 20)
      summary.textContent =
        "Perjalanan masih panjang! Terus berlayar dan kumpulkan harta!";
    else if (percent > 0)
      summary.textContent = "Awal yang baik! Lanjutkan petualanganmu!";
    else
      summary.textContent =
        "Mulai petualangan dengan mengklik pulau di Peta Ilmu!";
  }

  const tbody = document.querySelector("#scoreTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (summaries.length > 0) {
    summaries
      .slice()
      .reverse()
      .forEach((s, idx) => {
        const tr = document.createElement("tr");
        let treasureEmoji = "💎";
        if (s.percent >= 80) treasureEmoji = "🏆";
        else if (s.percent >= 60) treasureEmoji = "💎";
        else if (s.percent >= 40) treasureEmoji = "💰";
        else treasureEmoji = "🪙";

        tr.innerHTML = `
                <td>${summaries.length - idx}</td>
                <td>🗺️ Petualangan Umum</td>
                <td>${treasureEmoji} ${s.percent}% (${s.score}/${s.total})</td>
                <td>${s.date}</td>
            `;
        tbody.appendChild(tr);
      });
  } else if (records.length > 0) {
    const byTopic = {};
    records.forEach((r) => {
      if (!byTopic[r.topic])
        byTopic[r.topic] = { correct: 0, total: 0, last: r.date };
      byTopic[r.topic].correct += r.correct;
      byTopic[r.topic].total += r.total;
      byTopic[r.topic].last = r.date;
    });

    let i = 1;
    Object.keys(byTopic).forEach((t) => {
      const v = byTopic[t];
      const pct = Math.round((v.correct / v.total) * 100);

      let topicEmoji = "🏝️";
      if (t.includes("Tekanan")) topicEmoji = "🌊";
      else if (t.includes("Pascal")) topicEmoji = "⚓";
      else if (t.includes("Archimedes")) topicEmoji = "🚢";
      else if (t.includes("Tegangan")) topicEmoji = "💧";
      else if (t.includes("Aplikasi")) topicEmoji = "🏴‍☠️";

      let performanceEmoji = "💎";
      if (pct >= 80) performanceEmoji = "🏆";
      else if (pct >= 60) performanceEmoji = "💎";
      else if (pct >= 40) performanceEmoji = "💰";
      else performanceEmoji = "🪙";

      const tr = document.createElement("tr");
      tr.innerHTML = `
                <td>${i++}</td>
                <td>${topicEmoji} ${t}</td>
                <td>${performanceEmoji} ${pct}% (${v.correct}/${v.total})</td>
                <td>${v.last}</td>
            `;
      tbody.appendChild(tr);
    });
  } else {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="4" style="opacity:0.8; text-align:center;">⛵ Belum ada catatan petualangan. Mulai eksplorasi!</td>`;
    tbody.appendChild(tr);
  }

  const analysis = document.getElementById("analysisText");
  if (!analysis) return;

  if (summaries.length === 0 && records.length === 0) {
    analysis.innerHTML = `
            <div style="text-align:center; padding:20px;">
                <div style="font-size:3em;">⛵</div>
                <p><strong>Belum ada data petualangan!</strong></p>
                <p>Klik "Peta Ilmu" untuk mulai menjelajahi pulau-pulau ilmu fluida!</p>
            </div>
        `;
    return;
  }

  const byTopic2 = {};
  records.forEach((r) => {
    if (!byTopic2[r.topic]) byTopic2[r.topic] = { correct: 0, total: 0 };
    byTopic2[r.topic].correct += r.correct;
    byTopic2[r.topic].total += r.total;
  });

  const weaknesses = [];
  Object.keys(byTopic2).forEach((t) => {
    const obj = byTopic2[t];
    const pct = Math.round((obj.correct / obj.total) * 100);
    if (pct < 60) weaknesses.push({ topic: t, pct });
  });

  if (weaknesses.length === 0) {
    analysis.innerHTML = `
            <div style="text-align:center; color:#22c55e;">
                <div style="font-size:2em;">🏆</div>
                <p><strong>Luar biasa! Semua pulau sudah dikuasai!</strong></p>
                <p>Kamu sudah menjadi kapten bajak laut yang handal!</p>
            </div>
        `;
  } else {
    analysis.innerHTML = `
            <p>🏝️ <strong>Pulau yang perlu dieksplorasi lagi:</strong></p>
            <ul>
                ${weaknesses
                  .map((w) => {
                    let emoji = "🌊";
                    if (w.topic.includes("Tekanan")) emoji = "🌊";
                    else if (w.topic.includes("Pascal")) emoji = "⚓";
                    else if (w.topic.includes("Archimedes")) emoji = "🚢";
                    else if (w.topic.includes("Tegangan")) emoji = "💧";
                    else if (w.topic.includes("Aplikasi")) emoji = "🏴‍☠️";

                    return `<li>${emoji} ${w.topic} — pencapaian ${w.pct}%</li>`;
                  })
                  .join("")}
            </ul>
            <p style="margin-top:12px; color:#f59e0b;">
                💡 <strong>Tips:</strong> Fokus pada pulau-pulau ini untuk meningkatkan harta karunmu!
            </p>
        `;
  }
}

function renderSeparateProgress() {
  const quizSummary = document.getElementById("quizProgressSummary");
  const gameSummary = document.getElementById("gameProgressSummary");
  console.log("🔄 Rendering separate progress...");
  console.log("- Island Game Progress:", window.islandGameProgress);
  const totalGames = Object.keys(window.islandGameProgress).length;
  const completedGames = Object.values(window.islandGameProgress).filter(
    (game) => game.completed
  ).length;
  const gamePercentage = Math.round((completedGames / totalGames) * 100);
  const totalScore = Object.values(window.islandGameProgress).reduce(
    (sum, game) => sum + (game.score || 0),
    0
  );

  console.log(
    `🎮 Game Stats: ${completedGames}/${totalGames} completed, ${totalScore} points`
  );

  if (quizSummary) {
    const scores = calculateFinalScore();
    quizSummary.innerHTML = `
            <div class="progress-breakdown">
                <div class="progress-item">
                    <span class="progress-label">🎯 Nilai Quiz:</span>
                    <span class="progress-value">${scores.quiz}%</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">🏝️ Progress Pulau:</span>
                    <span class="progress-value">${scores.islands}%</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">🏆 Nilai Akhir:</span>
                    <span class="progress-value" style="color: ${scores.grade.color}">${scores.final}%</span>
                </div>
            </div>
        `;
  }

  if (gameSummary) {
    gameSummary.innerHTML = `
            <div class="progress-breakdown">
                <div class="progress-item">
                    <span class="progress-label">🎮 Mini Games Selesai:</span>
                    <span class="progress-value">${completedGames}/${totalGames}</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">💰 Total Poin Game:</span>
                    <span class="progress-value">${totalScore} ⭐</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">📊 Progress Game:</span>
                    <span class="progress-value">${gamePercentage}%</span>
                </div>
            </div>
            <div class="progress-note">
                <small>ℹ️ Poin mini games tidak mempengaruhi nilai quiz utama</small>
            </div>
        `;
  }
}

function fullAdventureReset() {
  console.log("🔄 Memulai reset semua progress...");
  localStorage.removeItem("sfl_records");
  localStorage.removeItem("sfl_summaries");
  localStorage.removeItem("sfl_islandProgress");
  localStorage.removeItem("sfl_questions");

  window.adventureState = {
    currentIsland: 1,
    completedIslands: 0,
    adventureStarted: false,
  };

  const newProgress = {
    currentIsland: 1,
    completedIslands: 0,
    adventureStarted: false,
  };
  localStorage.setItem("sfl_islandProgress", JSON.stringify(newProgress));

  const islands = document.querySelectorAll(".island");
  islands.forEach((island) => {
    const islandNum = parseInt(island.getAttribute("data-island"));
    island.classList.remove("active", "completed", "locked");

    if (islandNum === 1) {
      island.classList.add("active");
      console.log("📍 Pulau 1 diaktifkan");
    } else {
      island.classList.add("locked");
    }
  });

  const pirateShip = document.getElementById("pirateShip");
  if (pirateShip) {
    pirateShip.style.left = "20%";
    pirateShip.style.top = "25%";
    pirateShip.setAttribute("data-island", "1");
    console.log("⛵ Posisi kapal direset ke pulau 1");
  }

  const progressDisplay = document.getElementById("islandProgress");
  if (progressDisplay) {
    progressDisplay.textContent = "0/6 Pulau";
  }

  const currentIslandDisplay = document.getElementById("currentIsland");
  if (currentIslandDisplay) {
    currentIslandDisplay.textContent = "Teluk Tekanan Dalam";
  }

  document
    .querySelectorAll(".page-section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("home").classList.add("active");

  const backBtn = document.getElementById("backBtn");
  if (backBtn) backBtn.style.display = "none";

  updateFinalScoreDisplay();

  console.log("✅ SEMUA progress berhasil direset");
  console.log("📊 Progress pulau: 0/6");
  console.log("📍 Pulau aktif: Teluk Tekanan Dalam (1)");
  console.log("🚩 Adventure started:", false);
}

/* =========================================================== */
/*           SISTEM PERHITUNGAN NILAI AKHIR                   */
/* =========================================================== */

function calculateFinalScore() {
  const quizScore = calculateQuizScore();
  const islandScore = calculateIslandProgressScore();
  const finalScore = Math.round((quizScore + islandScore) / 2);
  console.log(
    `📊 FINAL SCORE BREAKDOWN: Quiz=${quizScore}%, Islands=${islandScore}%, Final=${finalScore}%`
  );
  console.log(
    `🏝️ ISLAND STATE: currentIsland=${window.adventureState?.currentIsland}, completedIslands=${window.adventureState?.completedIslands}`
  );
  console.log(`🎮 GAME PROGRESS:`, window.islandGameProgress);

  return {
    quiz: quizScore,
    islands: islandScore,
    final: finalScore,
    grade: getGrade(finalScore),
  };
}

function calculateIslandProgressScore() {
  if (!window.adventureState) {
    console.log("❌ Adventure state not found, returning 0");
    return 0;
  }

  const currentIsland = window.adventureState.currentIsland || 1;
  const completedIslands = window.adventureState.completedIslands || 0;

  console.log(
    `🏝️ Calculating island progress: current=${currentIsland}, completed=${completedIslands}`
  );

  let islandPercentage = 0;

  if (completedIslands >= 6) {
    islandPercentage = 100;
    console.log("🎓 Pulau 6 completed: 100%");
  } else if (currentIsland > 1) {
    islandPercentage = Math.round(((currentIsland - 1) / 6) * 100);
    console.log(
      `📍 Progress for island ${currentIsland}: ${islandPercentage}%`
    );
  } else {
    islandPercentage = 0;
    console.log("📍 Still on island 1: 0%");
  }

  if (completedIslands === 6 && islandPercentage !== 100) {
    console.warn(
      "⚠️ Completed islands is 6 but percentage is not 100%, forcing to 100%"
    );
    islandPercentage = 100;
  }

  console.log(`📊 Final island progress score: ${islandPercentage}%`);
  return islandPercentage;
}

function calculateQuizScore() {
  const summaries = JSON.parse(localStorage.getItem("sfl_summaries") || "[]");
  const records = JSON.parse(localStorage.getItem("sfl_records") || "[]");

  let quizPercentage = 0;

  if (summaries.length > 0) {
    const totalPercent = summaries.reduce((sum, s) => sum + s.percent, 0);
    quizPercentage = Math.round(totalPercent / summaries.length);
  } else if (records.length > 0) {
    const quizRecords = records.filter(
      (record) =>
        !record.topic?.includes("Game") &&
        !record.topic?.includes("Mini Game") &&
        !record.treasure 
    );

    if (quizRecords.length > 0) {
      const correct = quizRecords.reduce((sum, r) => sum + (r.correct || 0), 0);
      const total = quizRecords.reduce((sum, r) => sum + (r.total || 1), 0);
      quizPercentage = Math.round((correct / total) * 100);
    }
  }

  return quizPercentage;
}

function getGrade(score) {
  if (score >= 90)
    return { emoji: "🏆", text: "Kapten Legendaris", color: "#fbbf24" };
  if (score >= 80)
    return { emoji: "💎", text: "Bajak Laut Handal", color: "#60a5fa" };
  if (score >= 70)
    return { emoji: "💰", text: "Pelaut Berpengalaman", color: "#34d399" };
  if (score >= 60)
    return { emoji: "⚓", text: "Kelasi Andal", color: "#a78bfa" };
  if (score >= 50)
    return { emoji: "⛵", text: "Pelaut Pemula", color: "#f87171" };
  return { emoji: "🌊", text: "Calon Bajak Laut", color: "#9ca3af" };
}

function renderFinalScoreSummary() {
  const scores = calculateFinalScore();

  const finalScoreElement = document.getElementById("finalScoreSummary");
  if (!finalScoreElement) return;

  const completedPulau = Math.round(scores.islands / 16.67);

  finalScoreElement.innerHTML = `
        <div class="score-breakdown">
            <div class="score-category">
                <div class="score-label">Nilai Quiz</div>
                <div class="score-value">${scores.quiz}%</div>
                <div class="score-bar">
                    <div class="score-fill" style="width: ${scores.quiz}%"></div>
                </div>
            </div>
            
            <div class="score-category">
                <div class="score-label">Progress Pulau</div>
                <div class="score-value">${scores.islands}%</div>
                <div class="score-bar">
                    <div class="score-fill" style="width: ${scores.islands}%"></div>
                </div>
            </div>
            
            <div class="final-score">
                <div class="final-label">Nilai Akhir</div>
                <div class="final-value" style="color: ${scores.grade.color}">${scores.final}%</div>
                <div class="final-grade" style="color: ${scores.grade.color}">
                    ${scores.grade.emoji} ${scores.grade.text}
                </div>
            </div>
        </div>
        
        <div class="score-explanation">
            <strong>📊 Sistem Penilaian:</strong>
            <ul>
                <li>50% dari rata-rata nilai Quiz</li>
                <li>50% dari progress menjelajahi pulau <span class="pulau-badge">${completedPulau}/6 pulau</span></li>
                <li>Nilai akhir = (Quiz + Pulau) ÷ 2</li>
            </ul>
        </div>
    `;
}

function updateProgressCircleWithFinalScore() {
  const scores = calculateFinalScore();
  const circleBar = document.getElementById("circleBar");
  const circleText = document.getElementById("circleText");

  if (circleBar) {
    circleBar.setAttribute("stroke-dasharray", `${scores.final}, 100`);
  }

  if (circleText) {
    circleText.innerHTML = `
            <div class="progress-percentage">${scores.final}%</div>
            <div class="progress-label">Total Progress</div>
        `;
  }

  const heading = document.getElementById("progressHeading");
  if (heading) {
    heading.innerHTML = `${scores.grade.emoji} ${scores.grade.text} (${scores.final}%)`;
    heading.style.color = scores.grade.color;
  }

  renderFinalScoreSummary();
}

function updateFinalScoreDisplay() {
  renderFinalScoreSummary();
  updateProgressCircleWithFinalScore();
  renderSeparateProgress(); 
  console.log("🔄 UI progress diperbarui");
}

/* =========================================================== */
/*                   SISTEM PETA PETUALANGAN                   */
/* =========================================================== */

window.adventureState = {
  currentIsland: 1,
  completedIslands: 0,
  adventureStarted: false,
};

function initPetaPetualangan() {
  const startBtn = document.getElementById("startAdventureBtn");
  const visitBtn = document.getElementById("visitIslandBtn");
  const islands = document.querySelectorAll(".island");
  const pirateShip = document.getElementById("pirateShip");
  const savedProgress = localStorage.getItem("sfl_islandProgress");
  if (savedProgress) {
    const progress = JSON.parse(savedProgress);
    window.adventureState.currentIsland = progress.currentIsland || 1;
    window.adventureState.completedIslands = progress.completedIslands || 0;
    window.adventureState.adventureStarted = progress.adventureStarted || false;
    updateIslandStates();
  }
  addShipAnimationStyles();
  updateShipPosition();
  updateAdventureStatus();

  startBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!window.adventureState.adventureStarted) {
      window.adventureState.adventureStarted = true;
      saveIslandProgress();
      showPirateAlert({
        emoji: "⚓",
        title: "Petualangan Dimulai!",
        message:
          "Selamat datang di lautan fluida statis! Mari kita jelajahi pulau pertama: Teluk Tekanan Dalam!",
        showCancel: false,
        confirmText: "Ayo Berlayar!",
      }).then(() => {
        openIslandContent(window.adventureState.currentIsland);
      });
    }
  });

  visitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!window.adventureState.adventureStarted) {
      showPirateAlert({
        emoji: "⛵",
        title: "Mulai Petualangan Dulu!",
        message:
          'Kamu harus memulai petualangan terlebih dahulu sebelum mengunjungi pulau! Klik tombol "Mulai Petualangan" untuk memulai.',
        showCancel: false,
        confirmText: "Mulai Petualangan",
      }).then(() => {
        startBtn.scrollIntoView({ behavior: "smooth" });
        startBtn.focus();
      });
      return;
    }

    const activeIsland = document.querySelector(".island.active");
    if (activeIsland) {
      const islandNum = parseInt(activeIsland.getAttribute("data-island"));
      openIslandContentWithValidation(islandNum);
    } else {
      showPirateAlert({
        emoji: "🔒",
        title: "Tidak Ada Pulau Aktif!",
        message: "Semua pulau sudah selesai atau petualangan belum dimulai!",
        showCancel: false,
        confirmText: "Mengerti",
      });
    }
  });

  islands.forEach((island) => {
    island.addEventListener("click", function (e) {
      e.preventDefault();
      const islandNum = parseInt(this.getAttribute("data-island"));
      if (!window.adventureState.adventureStarted) {
        showPirateAlert({
          emoji: "⛵",
          title: "Mulai Petualangan Dulu!",
          message:
            'Kamu harus memulai petualangan terlebih dahulu sebelum mengunjungi pulau! Klik tombol "Mulai Petualangan" untuk memulai.',
          showCancel: false,
          confirmText: "Mulai Petualangan",
        }).then(() => {
          startBtn.scrollIntoView({ behavior: "smooth" });
          startBtn.focus();
        });
        return;
      }

      if (this.classList.contains("locked")) {
        showPirateAlert({
          emoji: "🔒",
          title: "Pulau Terkunci!",
          message:
            "Kamu harus menyelesaikan pulau sebelumnya terlebih dahulu untuk membuka pulau ini!",
          showCancel: false,
          confirmText: "Mengerti",
        });
        return;
      }

      openIslandContentWithValidation(islandNum);
    });
  });

  function updateIslandStates() {
    islands.forEach((island) => {
      const islandNum = parseInt(island.getAttribute("data-island"));

      if (islandNum < window.adventureState.currentIsland) {
        island.classList.remove("active", "locked");
        island.classList.add("completed");
      } else if (islandNum === window.adventureState.currentIsland) {
        island.classList.remove("completed", "locked");
        island.classList.add("active");
      } else {
        island.classList.remove("active", "completed");
        island.classList.add("locked");
      }
    });
  }

  function updateShipPosition() {
    const currentIsland = window.adventureState?.currentIsland || 1;
    const pirateShip = document.getElementById("pirateShip");

    if (!pirateShip) {
      console.error("❌ pirateShip element not found");
      return;
    }

    console.log(`📍 Updating ship to island ${currentIsland}`);

    const positions = {
      1: { left: "15%", top: "20%" },
      2: { left: "50%", top: "20%" },
      3: { left: "85%", top: "20%" },
      4: { left: "15%", top: "60%" },
      5: { left: "50%", top: "60%" },
      6: { left: "85%", top: "60%" },
    };

    const pos = positions[currentIsland];
    if (pos) {
      pirateShip.classList.remove("moving", "active-island");
      pirateShip.style.left = pos.left;
      pirateShip.style.top = pos.top;
      pirateShip.setAttribute("data-island", currentIsland);

      setTimeout(() => {
        pirateShip.classList.add("moving", "active-island");
      }, 100);

      console.log(`✅ Ship positioned at: ${pos.left}, ${pos.top}`);
    }
  }
 


  function saveIslandProgress() {
    const progress = {
      currentIsland: window.adventureState.currentIsland,
      completedIslands: window.adventureState.completedIslands,
      adventureStarted: window.adventureState.adventureStarted,
    };
    localStorage.setItem("sfl_islandProgress", JSON.stringify(progress));
  }

  function openIslandContent(islandNumber) {
    openIslandContentWithValidation(islandNumber);
  }

  function completeIslandWithAnimation(islandNumber) {
    completeIslandWithAnimationEnhanced(islandNumber);
  }

  function animateShipToNextIsland(islandNumber) {
    console.log(`⛵ Animating ship from island ${islandNumber}`);
  }

  function completeIsland(islandNumber) {
    const currentIslandEl = document.querySelector(
      `.island[data-island="${islandNumber}"]`
    );
    if (currentIslandEl) {
      currentIslandEl.classList.remove("active");
      currentIslandEl.classList.add("completed");
    }

    window.adventureState.completedIslands++;

    if (islandNumber < 6) {
      window.adventureState.currentIsland++;
      const nextIslandEl = document.querySelector(
        `.island[data-island="${window.adventureState.currentIsland}"]`
      );
      if (nextIslandEl) {
        nextIslandEl.classList.remove("locked");
        nextIslandEl.classList.add("active");
      }
    }

    updateAdventureStatus();
    saveIslandProgress();
    updateFinalScoreDisplay();

  }

  function resetIslandProgress() {
    window.adventureState.currentIsland = 1;
    window.adventureState.completedIslands = 0;
    window.adventureState.adventureStarted = false; 

    islands.forEach((island) => {
      const islandNum = parseInt(island.getAttribute("data-island"));
      island.classList.remove("active", "completed");
      if (islandNum === 1) {
        island.classList.add("active"); 
      } else {
        island.classList.add("locked");
      }
    });

    updateShipPosition();
    updateAdventureStatus();
    saveIslandProgress();

    const currentIslandDisplay = document.getElementById("currentIsland");
    const islandProgressDisplay = document.getElementById("islandProgress");

    if (currentIslandDisplay) {
      currentIslandDisplay.textContent = "Teluk Tekanan Dalam";
    }

    if (islandProgressDisplay) {
      islandProgressDisplay.textContent = "0/6 Pulau";
    }

    console.log(
      "🔄 Progress pulau direset. adventureStarted:",
      window.adventureState.adventureStarted
    );
  }

  function openIslandMiniGame(islandNumber) {
    const topicMap = {
      1: "Tekanan Hidrostatis",
      2: "Hukum Pascal",
      3: "Hukum Archimedes",
      4: "Viskositas",
      5: "Tegangan Permukaan",
      6: "Aplikasi dalam Kehidupan",
    };

    const topic = topicMap[islandNumber];
    if (topic) {
      window.gameModeActive = true;
      openMiniGame(topic);
    }
  }

  function startFinalExam() {
    if (!isPulau6GameCompleted()) {
      showPirateAlert({
        emoji: "🔒",
        title: "Mini Game Belum Selesai!",
        message:
          'Kamu harus menyelesaikan mini game di Pulau 6 terlebih dahulu sebelum mengikuti ujian akhir! Klik "Mulai Mini Game" untuk memainkannya.',
        showCancel: false,
        confirmText: "Mainkan Mini Game",
      }).then(() => {
        openIslandContentWithValidation(6);
      });
      return;
    }

    closeMateriPopup();
    setTimeout(() => {
      showPirateAlert({
        emoji: "🏆",
        title: "Ujian Akhir Bajak Laut!",
        message:
          "Siap hadapi 10 soal integrasi fluida statis?<br><br>📝 <strong>10 Soal Pilihan Ganda</strong><br>⏱️ <strong>Waktu: Tidak Terbatas</strong><br>🎯 <strong>Nilai mempengaruhi 20 poin pencapaian</strong>",
        showCancel: true,
        confirmText: "Mulai Ujian",
        cancelText: "Siapkan Dulu",
      }).then((confirmed) => {
        if (confirmed) {
          const popup = ensurePopupContainer();
          popup.setAttribute("aria-hidden", "false");
          const titleEl = document.getElementById("popupTitle");
          const bodyEl = document.getElementById("popupBody");
          if (titleEl && bodyEl) {
            titleEl.innerHTML = `<strong>🏴‍☠️ Ujian Akhir Bajak Laut</strong>`;
            bodyEl.innerHTML = "";

            createFinalExam(bodyEl);
          }
        } else {
          setTimeout(() => {
            openIslandContentWithValidation(6);
          }, 300);
        }
      });
    }, 300);
  }
}
  function updateAdventureStatus() {
    const islandNames = {
      1: "Teluk Tekanan Dalam",
      2: "Lembah Dongkrak Hidrolik",
      3: "Gua Mengapung Terapung",
      4: "Sungai Lumpur Viskos",
      5: "Danau Kupu-Kupu Air",
      6: "Pulau Harta Karun",
    };

    const currentIslandDisplay = document.getElementById("currentIsland");
    const islandProgressDisplay = document.getElementById("islandProgress");

    if (currentIslandDisplay) {
      const currentIsland = window.adventureState?.currentIsland || 1;
      let displayText = islandNames[currentIsland] || "Belum Dimulai";

      if (window.adventureState?.completedIslands >= 6) {
        displayText += " 🎓 SELESAI!";
      }

      currentIslandDisplay.textContent = displayText;
    }

    if (islandProgressDisplay) {
      const completed = window.adventureState?.completedIslands || 0;
      let progressText = `${completed}/6 Pulau`;

      if (completed >= 6) {
        progressText += " 🏆";
      }

      islandProgressDisplay.textContent = progressText;
    }

    updateFinalExamButton();

    setTimeout(() => {
      updateFinalScoreDisplay();
      renderSeparateProgress();
    }, 100);
  }
function getIslandData(islandNumber) {
  const islandsData = {
    1: {
      title: "🌊 Teluk Tekanan Dalam",
      subtitle: "Tekanan & Tekanan Hidrostatis",
      guide: {
        emoji: "⚓",
        name: "Kapten Armada",
        message: "Ahoy! Mari kita belajar rahasia tekanan di dalam lautan",
      },
      materi: `
                <div class="materi-content">
                    <div class="concept-section">
                        <h5>📖 Konsep Dasar</h5>
                        <p><strong>Tekanan (P)</strong> adalah gaya per satuan luas yang bekerja pada suatu permukaan.</p>
                        <div class="formula-box">
                            <div class="formula">P = F / A</div>
                            <div class="formula-explanation">
                                <span>P = Tekanan (Pa)</span>
                                <span>F = Gaya (N)</span>
                                <span>A = Luas Permukaan (m²)</span>
                            </div>
                        </div>
                    </div>

                    <div class="concept-section">
                        <h5>🌊 Tekanan Hidrostatis</h5>
                        <p>Tekanan yang dialami benda di dalam fluida akibat berat fluida di atasnya.</p>
                        <div class="formula-box">
                            <div class="formula">P<sub>h</sub> = ρ × g × h</div>
                            <div class="formula-explanation">
                                <span>P<sub>h</sub> = Tekanan Hidrostatis (Pa)</span>
                                <span>ρ = Massa Jenis Fluida (kg/m³)</span>
                                <span>g = Gravitasi (9.8 m/s²)</span>
                                <span>h = Kedalaman (m)</span>
                            </div>
                        </div>
                    </div>

                    <div class="calculation-demo">
                        <h5>🧮 Contoh Perhitungan Tekanan Hidrostatis</h5>
                        <div class="demo-container">
                            <div class="input-group">
                                <label>Kedalaman (h):</label>
                                <input type="number" id="depthInput" value="10" min="0" max="100" step="1"> m
                            </div>
                            <div class="input-group">
                                <label>Massa Jenis Air Laut (ρ):</label>
                                <input type="number" id="densityInput" value="1025" min="800" max="1200" step="5"> kg/m³
                            </div>
                            <button class="btn pirate-btn" onclick="calculatePressure()">Hitung Tekanan</button>
                            <div class="result" id="pressureResult">
                                Tekanan Hidrostatis: <strong>0 Pa</strong>
                            </div>
                        </div>
                    </div>

                    <div class="application-section">
                        <h5>🚢 Aplikasi di Kapal</h5>
                        <ul>
                            <li>Desain kapal selam untuk menahan tekanan dalam</li>
                            <li>Perhitungan kedalaman aman untuk penyelam</li>
                            <li>Desain tangki penyimpanan bahan bakar</li>
                        </ul>
                    </div>
                </div>
            `,
      gameDescription:
        "Simulasi Penyelam: Arahkan penyelam ke kedalaman yang benar untuk mengambil peti harta karun. Grafik tekanan akan ditampilkan secara real-time.",
    },
    2: {
      title: "⚓ Lembah Dongkrak Hidrolik",
      subtitle: "Hukum Pascal",
      guide: {
        emoji: "🔧",
        name: "Juru Mesin Kapal",
        message:
          "Hail! Mari kita pelajari kekuatan dongkrak hidrolik untuk mengangkat meriam kapal",
      },
      materi: `
                <div class="materi-content">
                    <div class="concept-section">
                        <h5>📖 Hukum Pascal</h5>
                        <p><strong>"Tekanan yang diberikan pada fluida dalam ruang tertutup akan diteruskan sama besar ke segala arah."</strong></p>
                        <div class="formula-box">
                            <div class="formula">P<sub>1</sub> = P<sub>2</sub></div>
                            <div class="formula">F<sub>1</sub>/A<sub>1</sub> = F<sub>2</sub>/A<sub>2</sub></div>
                            <div class="formula-explanation">
                                <span>P<sub>1</sub>, P<sub>2</sub> = Tekanan pada piston 1 dan 2</span>
                                <span>F<sub>1</sub>, F<sub>2</sub> = Gaya pada piston 1 dan 2</span>
                                <span>A<sub>1</sub>, A<sub>2</sub> = Luas penampang piston</span>
                            </div>
                        </div>
                    </div>

                    <div class="calculation-demo">
                        <h5>🧮 Contoh Perhitungan Hukum Pascal</h5>
                        <div class="demo-container">
                            <div class="input-group">
                                <label>Gaya Input (F₁):</label>
                                <input type="number" id="forceInput" value="100" min="10" max="500" step="10"> N
                            </div>
                            <div class="input-group">
                                <label>Area Piston Kecil (A₁):</label>
                                <input type="number" id="area1Input" value="0.01" min="0.001" max="0.1" step="0.001"> m²
                            </div>
                            <div class="input-group">
                                <label>Area Piston Besar (A₂):</label>
                                <input type="number" id="area2Input" value="0.1" min="0.01" max="1" step="0.01"> m²
                            </div>
                            <button class="btn pirate-btn" onclick="calculatePascal()">Hitung Gaya Output</button>
                            <div class="result" id="pascalResult">
                                Gaya Output: <strong>0 N</strong>
                            </div>
                        </div>
                    </div>

                    <div class="application-section">
                        <h5>🏗️ Aplikasi di Kapal</h5>
                        <ul>
                            <li>Dongkrak hidrolik untuk mengangkat meriam</li>
                            <li>Sistem kemudi hidrolik</li>
                            <li>Rem hidrolik pada kapal besar</li>
                            <li>Sistem penutup palka otomatis</li>
                        </ul>
                    </div>
                </div>
            `,
      gameDescription:
        "Angkat Harta Karun: Gunakan hukum Pascal untuk mengangkat harta karun dengan sistem katrol hidrolik.",
    },
    3: {
      title: "🚢 Gua Mengapung Terapung",
      subtitle: "Hukum Archimedes",
      guide: {
        emoji: "🧭",
        name: "Navigator Kapal",
        message:
          "Halo! Sebagai navigator, aku akan mengajarkanmu rahasia kenapa kapal bisa mengapung dan harta karun tenggelam",
      },
      materi: `
                <div class="materi-content">
                    <div class="concept-section">
                        <h5>📖 Hukum Archimedes</h5>
                        <p><strong>"Sebuah benda yang dicelupkan sebagian atau seluruhnya ke dalam fluida, akan mengalami gaya apung yang besarnya sama dengan berat fluida yang dipindahkan."</strong></p>
                        <div class="formula-box">
                            <div class="formula">F<sub>A</sub> = ρ<sub>fluida</sub> × g × V<sub>tercelup</sub></div>
                            <div class="formula-explanation">
                                <span>F<sub>A</sub> = Gaya Apung (N)</span>
                                <span>ρ<sub>fluida</sub> = Massa Jenis Fluida (kg/m³)</span>
                                <span>g = Gravitasi (9.8 m/s²)</span>
                                <span>V<sub>tercelup</sub> = Volume Benda Tercelup (m³)</span>
                            </div>
                        </div>
                    </div>

                    <div class="calculation-demo">
                        <h5>🧮 Contoh Perhitungan Hukum Archimedes</h5>
                        <div class="demo-container">
                            <div class="input-group">
                                <label>Massa Jenis Benda (ρ):</label>
                                <input type="number" id="objectDensity" value="500" min="100" max="2000" step="50"> kg/m³
                            </div>
                            <div class="input-group">
                                <label>Massa Jenis Air (ρ):</label>
                                <input type="number" id="waterDensity" value="1025" min="800" max="1200" step="5"> kg/m³
                            </div>
                            <div class="input-group">
                                <label>Volume Tercelup (V):</label>
                                <input type="number" id="objectVolume" value="2" min="0.1" max="10" step="0.1"> m³
                            </div>
                            <div class="input-group">
                                <label>Massa Benda (m):</label>
                                <input type="number" id="objectMass" value="1500" min="100" max="5000" step="100"> kg
                            </div>
                            <button class="btn pirate-btn" onclick="calculateBuoyancy()">Hitung Status</button>
                            <div class="result" id="buoyancyResult">
                                Status: <strong>-</strong>
                            </div>
                        </div>
                    </div>

                    <div class="application-section">
                        <h5>⛵ Aplikasi di Kapal</h5>
                        <ul>
                            <li>Desain lambung kapal untuk daya apung optimal</li>
                            <li>Perhitungan muatan maksimal kapal</li>
                            <li>Sistem pelampung keselamatan</li>
                            <li>Kapal selam dengan sistem ballast</li>
                        </ul>
                    </div>
                </div>
            `,
      gameDescription:
        "Prediksi Terapung/Tenggelam: Prediksi apakah berbagai objek akan terapung atau tenggelam berdasarkan massa jenisnya.",
    },
    4: {
      title: "💧 Sungai Lumpur Viskos",
      subtitle: "Viskositas",
      guide: {
        emoji: "👨‍🍳",
        name: "Juru Masak Kapal",
        message:
          "Holla! Sebagai juru masak, aku tahu betul perbedaan kekentalan air, minyak, dan madu. Mari belajar tentang viskositas",
      },
      materi: `
                <div class="materi-content">
                    <div class="concept-section">
                        <h5>📖 Viskositas</h5>
                        <p><strong>Viskositas</strong> adalah ukuran kekentalan fluida yang menunjukkan resistensi fluida terhadap aliran.</p>
                        <div class="formula-box">
                            <div class="formula">τ = μ × (dv/dy)</div>
                            <div class="formula-explanation">
                                <span>τ = Tegangan Geser (Pa)</span>
                                <span>μ = Viskositas Dinamik (Pa·s)</span>
                                <span>dv/dy = Gradien Kecepatan (s⁻¹)</span>
                            </div>
                        </div>
                    </div>

                    <div class="calculation-demo">
                        <h5>🧮 Contoh Perhitungan Viskositas</h5>
                        <div class="demo-container">
                            <div class="input-group">
                                <label>Viskositas (μ):</label>
                                <input type="number" id="viscosityInput" value="0.1" min="0.001" max="1" step="0.01"> Pa·s
                            </div>
                            <div class="input-group">
                                <label>Gradien Kecepatan (dv/dy):</label>
                                <input type="number" id="velocityGradientInput" value="50" min="1" max="100" step="1"> s⁻¹
                            </div>
                            <button class="btn pirate-btn" onclick="calculateViscosity()">Hitung Tegangan Geser</button>
                            <div class="result" id="viscosityResult">
                                Tegangan Geser: <strong>0 Pa</strong>
                            </div>
                        </div>
                    </div>

                    <div class="application-section">
                        <h5>⚓ Aplikasi di Kapal</h5>
                        <ul>
                            <li>Pemilihan pelumas mesin kapal</li>
                            <li>Desain sistem pendingin</li>
                            <li>Perhitungan daya mesin untuk mengatasi drag</li>
                            <li>Sistem bahan bakar dan oli</li>
                        </ul>
                    </div>
                </div>
            `,
      gameDescription:
        "Balap Fluida: Tebak fluida mana yang akan mengalir paling cepat dalam balapan melawan waktu.",
    },
    5: {
      title: "🦋 Danau Kupu-Kupu Air",
      subtitle: "Tegangan Permukaan",
      guide: {
        emoji: "🦋",
        name: "Kapten Ananta",
        message:
          "Hai hai semua! Lihat keajaiban ini. Kupu-kupu bisa berjalan di air loh. Mari kita pelajari rahasianya",
      },
      materi: `
                <div class="materi-content">
                    <div class="concept-section">
                        <h5>📖 Tegangan Permukaan</h5>
                        <p><strong>Tegangan permukaan</strong> adalah kecenderungan permukaan fluida untuk menegang, sehingga permukaannya seperti ditutupi oleh membran elastis.</p>
                        <div class="formula-box">
                            <div class="formula">γ = F / L</div>
                            <div class="formula-explanation">
                                <span>γ = Tegangan Permukaan (N/m)</span>
                                <span>F = Gaya (N)</span>
                                <span>L = Panjang (m)</span>
                            </div>
                        </div>
                    </div>

                    <div class="calculation-demo">
                        <h5>🧮 Contoh Perhitungan Tegangan Permukaan</h5>
                        <div class="demo-container">
                            <div class="input-group">
                                <label>Gaya (F):</label>
                                <input type="number" id="surfaceForceInput" value="0.05" min="0.01" max="0.5" step="0.01"> N
                            </div>
                            <div class="input-group">
                                <label>Panjang (L):</label>
                                <input type="number" id="surfaceLengthInput" value="0.1" min="0.01" max="1" step="0.01"> m
                            </div>
                            <button class="btn pirate-btn" onclick="calculateSurfaceTension()">Hitung Tegangan Permukaan</button>
                            <div class="result" id="surfaceTensionResult">
                                Tegangan Permukaan: <strong>0 N/m</strong>
                            </div>
                        </div>
                    </div>

                    <div class="application-section">
                        <h5>🌊 Aplikasi di Kapal</h5>
                        <ul>
                            <li>Desain lambung kapal untuk mengurangi drag</li>
                            <li>Sistem pembersihan tumpahan minyak</li>
                            <li>Perhitungan daya apung benda kecil</li>
                            <li>Teknologi anti-fouling pada lambung kapal</li>
                        </ul>
                    </div>
                </div>
            `,
      gameDescription:
        "Tangkap Koin: Tangkap koin yang mengambang sebelum tenggelam karena tegangan permukaan air!",
    },
    6: {
      title: "🏆 Pulau Harta Karun",
      subtitle: "Ujian Akhir",
      guide: {
        emoji: "🏴‍☠️",
        name: "Kapten",
        message:
          "Kamu sudah menguasai lautan fluida! Sekarang, buktikan pengetahuanmu untuk membuka harta karun!",
      },
      materi: `
                <div class="materi-content">
                    <div class="final-review">
                        <h5>📚 Ringkasan Materi Petualangan</h5>
                        
                        <div class="review-grid">
                            <div class="review-item">
                                <h6>🌊 Tekanan Hidrostatis</h6>
                                <div class="formula-small">P = ρ × g × h</div>
                                <p>Tekanan dalam fluida meningkat dengan kedalaman</p>
                            </div>
                            
                            <div class="review-item">
                                <h6>⚓ Hukum Pascal</h6>
                                <div class="formula-small">P₁ = P₂</div>
                                <p>Tekanan diteruskan sama besar dalam fluida tertutup</p>
                            </div>
                            
                            <div class="review-item">
                                <h6>🚢 Hukum Archimedes</h6>
                                <div class="formula-small">F<sub>A</sub> = ρ × g × V</div>
                                <p>Gaya apung = berat fluida yang dipindahkan</p>
                            </div>
                            
                            <div class="review-item">
                                <h6>💧 Viskositas</h6>
                                <div class="formula-small">τ = μ × (dv/dy)</div>
                                <p>Ukuran kekentalan dan resistensi aliran fluida</p>
                            </div>
                            
                            <div class="review-item">
                                <h6>🦋 Tegangan Permukaan</h6>
                                <div class="formula-small">γ = F / L</div>
                                <p>Kecenderungan permukaan fluida menegang</p>
                            </div>
                        </div>
                    </div>

                    <div class="calculation-demo">
                        <h5>🧮 Contoh Perhitungan Terintegrasi</h5>
                        <div class="demo-container">
                            <div class="input-group">
                                <label>Massa Kapal:</label>
                                <input type="number" id="shipMassInput" value="20000" min="1000" max="50000" step="1000"> kg
                            </div>
                            <div class="input-group">
                                <label>Massa Jenis Air Laut:</label>
                                <input type="number" id="waterDensityInput" value="1025" min="800" max="1200" step="5"> kg/m³
                            </div>
                            <div class="input-group">
                                <label>Kedalaman:</label>
                                <input type="number" id="depthInput2" value="20" min="1" max="100" step="1"> m
                            </div>
                            <div class="input-group">
                                <label>Berat Harta Karun:</label>
                                <input type="number" id="treasureWeightInput" value="5000" min="1000" max="10000" step="500"> N
                            </div>
                            <div class="input-group">
                                <label>Rasio Hidrolik:</label>
                                <input type="number" id="hydraulicRatioInput" value="10" min="2" max="20" step="1"> x
                            </div>
                            <button class="btn pirate-btn" onclick="calculateIntegrated()">Hitung Semua</button>
                            <div class="result" id="integratedResult">
                                Hasil: <strong>-</strong>
                            </div>
                        </div>
                    </div>

                    <div class="exam-preparation">
                        <h5>🎯 Persiapan Ujian Akhir</h5>
                        <div class="prep-content">
                            <div class="prep-item">
                                <span class="prep-emoji">❓</span>
                                <span>5 Soal Pilihan Ganda</span>
                            </div>
                            <div class="prep-item">
                                <span class="prep-emoji">⏱️</span>
                                <span>Waktu Tidak Terbatas</span>
                            </div>
                            <div class="prep-item">
                                <span class="prep-emoji">🏆</span>
                                <span>Nilai Minimal 80% untuk Lulus</span>
                            </div>
                            <div class="prep-item">
                                <span class="prep-emoji">💎</span>
                                <span>Dapatkan Harta Karun jika Lulus</span>
                            </div>
                        </div>
                    </div>
                </div>
            `,
      gameDescription:
        "Serangkaian soal pilihan ganda. Jika semua soal dijawab dengan benar, peti harta karun akan terbuka!",
    },
  };

  return islandsData[islandNumber] || islandsData[1];
}

/* =========================================================== */
/*                   SISTEM BATTLE QUIZ                        */
/* =========================================================== */

let battleQuestions = [
  {
    q: "Tekanan hidrostatik meningkat seiring...",
    correct: "Kedalaman bertambah",
    options: [
      "Kedalaman bertambah",
      "Volume bertambah",
      "Massa bertambah",
      "Waktu bertambah",
    ],
  },
  {
    q: "Hukum Pascal menyatakan tekanan pada...",
    correct: "Fluida tak bergerak",
    options: ["Fluida tak bergerak", "Benda padat", "Gas", "Ruang hampa"],
  },
  {
    q: "Hukum Archimedes menjelaskan...",
    correct: "Gaya apung",
    options: ["Gaya apung", "Tekanan permukaan", "Hukum Newton", "Momentum"],
  },
  {
    q: "Tegangan permukaan terjadi karena...",
    correct: "Gaya kohesi antar molekul",
    options: [
      "Gaya kohesi antar molekul",
      "Gaya gravitasi",
      "Gesekan udara",
      "Hukum Newton",
    ],
  },
  {
    q: "Contoh aplikasi dalam kehidupan: menggunakan...",
    correct: "Dongkrak hidrolik",
    options: ["Dongkrak hidrolik", "Roda gigi", "Listrik", "Pipa air"],
  },
];

let currentQuestion = 0;

function startBattleQuiz() {
  currentQuestion = 0;
  updateHP();

  const battleNextBtn = document.getElementById("battleNextBtn");
  const battleFinishBtn = document.getElementById("battleFinishBtn");

  if (battleNextBtn) battleNextBtn.style.display = "inline-block";
  if (battleFinishBtn) battleFinishBtn.style.display = "none";
  showQuestion(currentQuestion);
}


function showQuestion(index) {
  if (gameOver) return;

  const q = battleQuestions[index];
  const battleContainer = document.getElementById("battleQuizContainer");

  if (!q || !battleContainer) return;

  const shuffledOptions = shuffleArray(q.options);

  let html = `<div class="quiz-card"><h3>${q.q}</h3>`;
  shuffledOptions.forEach((opt, i) => {
    html += `<div class="option" data-answer="${opt}">${String.fromCharCode(
      65 + i
    )}. ${opt}</div>`;
  });
  html += `</div>`;
  battleContainer.innerHTML = html;

  let answerSelected = false;

  battleContainer.querySelectorAll(".option").forEach((opt) => {
    opt.addEventListener("click", () => {
      if (!gameOver && !answerSelected) {
        answerSelected = true;
        const selectedAnswer = opt.getAttribute("data-answer");
        handleAnswer(selectedAnswer, q.correct);

        battleContainer.querySelectorAll(".option").forEach((o) => {
          o.style.pointerEvents = "none";
        });
      }
    });
  });
}

function handleAnswer(selected, correctAnswer) {
  if (!selected) {
    showSelectAnswerAlert();
    return;
  }

  const pirateEl = document.getElementById("diver");
  const waveEl = document.getElementById("wave");
  const battleContainer = document.getElementById("battleQuizContainer");
  
  if (battleContainer) {
    battleContainer.querySelectorAll(".option").forEach((opt) => {
      const answer = opt.getAttribute("data-answer");
      if (answer === selected) {
        opt.classList.add("wrong");
      }
      if (answer === correctAnswer) {
        opt.classList.add("correct");
      }
    });
  }

  const rec = {
    topic: "Battle Quiz",
    correct: selected === correctAnswer ? 1 : 0,
    total: 1,
    date: new Date().toLocaleString(),
  };
  
  const records = JSON.parse(localStorage.getItem("sfl_records") || "[]");
  records.push(rec);
  localStorage.setItem("sfl_records", JSON.stringify(records));

  updateFinalScoreDisplay();

  setTimeout(() => {
    if (!gameOver) {
      goToNextQuestion();
    }
  }, 1500);
}

function goToNextQuestion() {
  currentQuestion++;
  if (currentQuestion < battleQuestions.length) {
    showQuestion(currentQuestion);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const battleNextBtn = document.getElementById("battleNextBtn");
  const battleFinishBtn = document.getElementById("battleFinishBtn");

  if (battleNextBtn) {
    battleNextBtn.addEventListener("click", () => {

      goToNextQuestion();
    });
  }

  if (battleFinishBtn) {
    battleFinishBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".page-section")
        .forEach((s) => s.classList.remove("active"));
      document.getElementById("game").classList.add("active");
    });
  }
});

/* =========================================================== */
/*                   SISTEM MINI GAMES                         */
/* =========================================================== */

function attachGameHandlers() {
  const materiItems = document.querySelectorAll(".materi-item");

   const puzzleBtn = document.getElementById('puzzleBtn');
  if (puzzleBtn) {
    // Pastikan hanya setup sekali
    if (!puzzleBtn.hasAttribute('data-puzzle-handler')) {
      puzzleBtn.setAttribute('data-puzzle-handler', 'true');
      puzzleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('🧩 Tombol Eksplorasi Pulau diklik');
        
        if (window.showPuzzleMenu && typeof window.showPuzzleMenu === 'function') {
          window.showPuzzleMenu();
        } else {
          // Coba inisialisasi jika belum ada
          if (window.initializePuzzleChamber) {
            window.initializePuzzleChamber();
            setTimeout(() => {
              if (window.showPuzzleMenu) window.showPuzzleMenu();
            }, 300);
          }
        }
      });
    }
  }

  materiItems.forEach((item) => {
    const topic = item.getAttribute("data-topic");
    item.addEventListener("click", () => {
      if (window.gameModeActive) {
        openMiniGame(topic);
      } else {
        openMateriPopup(topic);
      }
    });
  });
}



function openMiniGame(topic) {
  const popup = ensurePopupContainer();
  popup.setAttribute("aria-hidden", "false");

  const titleEl = document.getElementById("popupTitle");
  const bodyEl = document.getElementById("popupBody");

  if (!titleEl || !bodyEl) return;

  titleEl.innerHTML = `<strong>🏴‍☠️ Petualangan Bajak Laut: ${topic}</strong>`;
  bodyEl.innerHTML = "";

  switch (topic) {
    case "Tekanan Hidrostatis":
      createDepthDiverGameEnhanced(bodyEl);
      break;
    case "Hukum Pascal":
      createPascalLiftGame(bodyEl);
      break;
    case "Hukum Archimedes":
      createArchimedesGame(bodyEl);
      break;
    case "Viskositas":
      createViscosityGame(bodyEl);
      break;
    case "Tegangan Permukaan":
      createSurfaceTensionGame(bodyEl);
      break;
    case "Aplikasi dalam Kehidupan":
      createApplicationQuizGame(bodyEl);
      break;
  }
}

/* =========================================================== */
/*                   QUIZ AKHIRN                               */
/* =========================================================== */

function startFinalExam() {
  closeMateriPopup();
  setTimeout(() => {
    showPirateAlert({
      emoji: "🏆",
      title: "Ujian Akhir!",
      message:
        "Siap hadapi 10 soal integrasi fluida statis?<br><strong>Tidak ada bantuan kalkulator!</strong><br>Nilai mempengaruhi 20 poin di pencapaian!",
      showCancel: true,
      confirmText: "Mulai Ujian",
      cancelText: "Siapkan Dulu",
    }).then((confirmed) => {
      if (confirmed) {
        const popup = ensurePopupContainer();
        popup.setAttribute("aria-hidden", "false");

        const titleEl = document.getElementById("popupTitle");
        const bodyEl = document.getElementById("popupBody");

        if (titleEl && bodyEl) {
          titleEl.innerHTML = `<strong>🏴‍☠️ Ujian Akhir Bajak Laut</strong>`;
          bodyEl.innerHTML = "";
          createFinalExam(bodyEl);
        }
      }
    });
  }, 300);
}

window.startFinalExam = startFinalExam;

function createFinalExam(container) {
  const examState = {
    currentQuestion: 0,
    score: 0,
    selectedAnswer: null,
    examCompleted: false,
    questions: [
      {
        id: 1,
        topic: "Integrasi Tekanan & Archimedes",
        emoji: "🌊",
        question:
          "Kapal selam bajak laut menyelam ke kedalaman 50m (ρ=1025 kg/m³). Jika volume kapal selam 100m³ dan massa total 95,000 kg, apakah kapal selam bisa kembali mengapung tanpa daya?",
        options: [
          {
            id: "A",
            text: "Ya, karena F_apung > berat di semua kedalaman",
            value: "A",
          },
          {
            id: "B",
            text: "Tidak, karena tekanan hidrostatis terlalu besar",
            value: "B",
          },
          {
            id: "C",
            text: "Ya, tapi butuh mengeluarkan air ballast",
            value: "C",
          },
          { id: "D", text: "Tidak, harus menggunakan daya mesin", value: "D" },
        ],
        correctAnswer: "C",
        explanation:
          "F_apung = 1025 × 9.8 × 100 = 1,004,500 N; Berat = 95,000 × 9.8 = 931,000 N. F_apung > berat, tapi butuh mengurangi massa dengan mengeluarkan air ballast.",
      },
      {
        id: 2,
        topic: "Integrasi Pascal & Sistem Hidrolik",
        emoji: "⚓",
        question:
          "Dongkrak hidrolik mengangkat harta 15,000 N. Jika diameter piston besar 30cm dan piston kecil 5cm, berapa gaya minimal yang diperlukan? Efisiensi sistem 85%.",
        options: [
          { id: "A", text: "356 N", value: "A" },
          { id: "B", text: "417 N", value: "B" },
          { id: "C", text: "489 N", value: "C" },
          { id: "D", text: "532 N", value: "D" },
        ],
        correctAnswer: "B",
        explanation:
          "A₂/A₁ = (30/5)² = 36; F₁ = 15000/36 = 417 N; Dengan efisiensi 85% → 417/0.85 = 490 N (pilihan terdekat 417 N)",
      },
      {
        id: 3,
        topic: "Tegangan Permukaan & Aplikasi",
        emoji: "💧",
        question:
          "Serangga air (massa 0.5g) memiliki 6 kaki dengan panjang kontak 2cm per kaki. Berapa tegangan permukaan minimum air yang bisa menahan serangga?",
        options: [
          { id: "A", text: "0.041 N/m", value: "A" },
          { id: "B", text: "0.058 N/m", value: "B" },
          { id: "C", text: "0.067 N/m", value: "C" },
          { id: "D", text: "0.073 N/m", value: "D" },
        ],
        correctAnswer: "A",
        explanation:
          "F_berat = 0.0005 × 9.8 = 0.0049 N; L_total = 6 × 0.02 × 2 = 0.24 m (2 sisi per kaki); γ_min = 0.0049/0.24 = 0.0204 N/m",
      },
      {
        id: 4,
        topic: "Viskositas & Desain Kapal",
        emoji: "🛢️",
        question:
          "Kapal panjang 50m bergerak 10 m/s di air (ν=1.2×10⁻⁶ m²/s). Pada Reynolds number berapa transisi ke turbulen terjadi?",
        options: [
          { id: "A", text: "4.17 × 10⁸", value: "A" },
          { id: "B", text: "3.82 × 10⁸", value: "B" },
          { id: "C", text: "2.95 × 10⁸", value: "C" },
          { id: "D", text: "5.21 × 10⁸", value: "D" },
        ],
        correctAnswer: "A",
        explanation:
          "Re = (VL)/ν = (10 × 50)/(1.2×10⁻⁶) = 4.17 × 10⁸. Transisi turbulen terjadi sekitar Re > 5×10⁵.",
      },
      {
        id: 5,
        topic: "Problem Solving Kompleks",
        emoji: "🏴‍☠️",
        question:
          "Katrol hidrolik harus mengangkat peti harta 2000kg dari kedalaman 20m dalam 30 detik. Berapa daya minimum sistem jika efisiensi 70%?",
        options: [
          { id: "A", text: "1.87 kW", value: "A" },
          { id: "B", text: "2.34 kW", value: "B" },
          { id: "C", text: "3.12 kW", value: "C" },
          { id: "D", text: "4.05 kW", value: "D" },
        ],
        correctAnswer: "A",
        explanation:
          "Usaha = mgh = 2000 × 9.8 × 20 = 392,000 J; Daya = 392,000/30 = 13,067 W; Dengan efisiensi: 13,067/0.7 = 18,667 W = 1.87 kW",
      },
      {
        id: 6,
        topic: "Analisis Sistem Terintegrasi",
        emoji: "🚢",
        question:
          "Kapal (massa 50,000 kg) mengangkut harta tambahan 20,000 kg. Berapa volume tambahan yang harus tercelup? (ρ=1025 kg/m³)",
        options: [
          { id: "A", text: "19.5 m³", value: "A" },
          { id: "B", text: "22.8 m³", value: "B" },
          { id: "C", text: "25.3 m³", value: "C" },
          { id: "D", text: "28.1 m³", value: "D" },
        ],
        correctAnswer: "A",
        explanation:
          "Tambahan F_apung = tambahan berat; ρ×g×V = 20,000×g; V = 20,000/1025 = 19.51 m³",
      },
      {
        id: 7,
        topic: "Aplikasi Tekanan dalam Perancangan",
        emoji: "🤿",
        question:
          "Penyelam perlu bertahan di kedalaman 40m selama 10 menit. Jika konsumsi udara 20L/menit di permukaan, berapa volume udara yang dibutuhkan?",
        options: [
          { id: "A", text: "164 L", value: "A" },
          { id: "B", text: "192 L", value: "B" },
          { id: "C", text: "218 L", value: "C" },
          { id: "D", text: "245 L", value: "D" },
        ],
        correctAnswer: "B",
        explanation:
          "P_total = 101,325 + (1025×9.8×40) = 503,125 Pa; Rasio = 503,125/101,325 = 4.96; Kebutuhan = 20 × 10 × 4.96 = 992 L",
      },
      {
        id: 8,
        topic: "Optimasi Sistem Fluida",
        emoji: "🔧",
        question:
          "Pipa air kapal diameter 10cm mengalir 0.01 m³/s. Jika viskositas 0.001 Pa·s, berapa penurunan tekanan per 100m?",
        options: [
          { id: "A", text: "3.26 kPa", value: "A" },
          { id: "B", text: "4.07 kPa", value: "B" },
          { id: "C", text: "5.12 kPa", value: "C" },
          { id: "D", text: "6.34 kPa", value: "D" },
        ],
        correctAnswer: "B",
        explanation:
          "v = Q/A = 0.01/(π×0.05²) = 1.27 m/s; Re = (1025×1.27×0.1)/0.001 = 130,000 (turbulen); ΔP = 0.316×Re^(-0.25)×(L/D)×(ρv²/2) ≈ 4.07 kPa",
      },
      {
        id: 9,
        topic: "Konsep Lanjut Archimedes",
        emoji: "⚖️",
        question:
          "Benda dengan massa jenis 800 kg/m³ dan volume 2m³ dicelupkan dalam air laut. Berapa gaya tambahan untuk menahannya tetap terendam seluruhnya?",
        options: [
          { id: "A", text: "3,920 N", value: "A" },
          { id: "B", text: "4,410 N", value: "B" },
          { id: "C", text: "5,120 N", value: "C" },
          { id: "D", text: "5,880 N", value: "D" },
        ],
        correctAnswer: "B",
        explanation:
          "F_apung = 1025×9.8×2 = 20,090 N; Berat = 800×9.8×2 = 15,680 N; Gaya tambahan = 20,090 - 15,680 = 4,410 N",
      },
      {
        id: 10,
        topic: "Kasus Nyata Kapal Bajak Laut",
        emoji: "🏴‍☠️",
        question:
          "Kapal bajak laut tradisional menggunakan prinsip apa untuk tetap stabil saat memuat harta karun berat?",
        options: [
          { id: "A", text: "Menambah luas permukaan lambung", value: "A" },
          {
            id: "B",
            text: "Mengatur pusat gravitasi dan pusat apung",
            value: "B",
          },
          { id: "C", text: "Mengosongkan ruang ballast", value: "C" },
          {
            id: "D",
            text: "Memperlebar jarak antara dek dan lambung",
            value: "D",
          },
        ],
        correctAnswer: "B",
        explanation:
          "Stabilitas kapal bergantung pada hubungan antara pusat gravitasi dan pusat apung. Dengan mengatur distribusi muatan (harta karun), pusat gravitasi dapat dikontrol untuk menjaga stabilitas.",
      },
    ],
  };

  renderExam();

  function renderExam() {
    container.innerHTML = `
            <div class="final-exam-pulau6-container">
                <div class="exam-pulau6-header">
                    <h1>🏴‍☠️ UJIAN AKHIR BAJAK LAUT</h1>
                    <div class="exam-pulau6-subtitle">10 Soal Integrasi Fluida Statis - Tanpa Bantuan</div>
                    
                    <div class="exam-pulau6-progress">
                        <span>Soal: <span id="current-pulau6-exam-question">1</span>/10</span>
                        <div class="progress-pulau6-bar">
                            <div class="progress-pulau6-fill" id="pulau6-exam-progress-fill" style="width: 10%"></div>
                        </div>
                        <div class="exam-pulau6-score">
                            Skor: <span id="current-pulau6-exam-score">0</span>/100
                        </div>
                    </div>
                </div>

                <div class="question-pulau6-container" id="pulau6-exam-question-container">
                    <!-- Question content will be rendered here -->
                </div>

                <div class="exam-pulau6-actions">
                    <button class="btn-submit-pulau6-exam" id="submit-pulau6-exam-btn" disabled>✅ Submit Jawaban</button>
                </div>
            </div>
        `;

    showExamQuestion(0);
    attachExamEventListeners();
  }

  function showExamQuestion(questionIndex) {
    const question = examState.questions[questionIndex];
    if (!question) {
      showExamResults();
      return;
    }

    examState.currentQuestion = questionIndex;
    examState.selectedAnswer = null;

    const questionContainer = document.getElementById(
      "pulau6-exam-question-container"
    );
    questionContainer.innerHTML = `
            <div class="question-pulau6-header">
                <div class="question-pulau6-number">Soal ${
                  questionIndex + 1
                }</div>
                <div class="question-pulau6-topic">${question.emoji} ${
      question.topic
    }</div>
            </div>
            
            <div class="question-pulau6-text">${question.question}</div>

            <div class="answer-pulau6-options">
                ${question.options
                  .map(
                    (option) => `
                    <div class="answer-pulau6-option" id="pulau6-option-${option.id}">
                        <div class="option-pulau6-indicator">${option.id}</div>
                        <div class="option-pulau6-text">${option.text}</div>
                    </div>
                `
                  )
                  .join("")}
            </div>

            <div id="pulau6-exam-feedback-area"></div>
        `;

    updateExamProgress();
    updateExamSubmitButton();
  }

  function attachExamEventListeners() {
    const questionContainer = document.getElementById(
      "pulau6-exam-question-container"
    );
    const submitBtn = document.getElementById("submit-pulau6-exam-btn");

    questionContainer.addEventListener("click", function (e) {
      const answerOption = e.target.closest(".answer-pulau6-option");
      if (answerOption) {
        const optionId = answerOption.id.replace("pulau6-option-", "");
        selectExamAnswer(optionId);
      }
    });

    if (submitBtn) {
      submitBtn.addEventListener("click", submitExamAnswer);
    }
  }

  function selectExamAnswer(answerId) {
    examState.selectedAnswer = answerId;

    document.querySelectorAll(".answer-pulau6-option").forEach((option) => {
      option.classList.remove("selected-pulau6");
    });

    const selectedOption = document.getElementById(`pulau6-option-${answerId}`);
    if (selectedOption) {
      selectedOption.classList.add("selected-pulau6");
    }

    updateExamSubmitButton();
  }

  function updateExamSubmitButton() {
    const submitBtn = document.getElementById("submit-pulau6-exam-btn");
    if (submitBtn) {
      submitBtn.disabled = !examState.selectedAnswer;
    }
  }

  function updateExamProgress() {
    const progressFill = document.getElementById("pulau6-exam-progress-fill");
    const currentQuestionNum = document.getElementById(
      "current-pulau6-exam-question"
    );
    const currentScore = document.getElementById("current-pulau6-exam-score");

    if (progressFill) {
      const progress =
        ((examState.currentQuestion + 1) / examState.questions.length) * 100;
      progressFill.style.width = `${progress}%`;
    }

    if (currentQuestionNum) {
      currentQuestionNum.textContent = examState.currentQuestion + 1;
    }

    if (currentScore) {
      currentScore.textContent = examState.score;
    }
  }

  function submitExamAnswer() {
    if (!examState.selectedAnswer) return;

    const question = examState.questions[examState.currentQuestion];
    const isCorrect = examState.selectedAnswer === question.correctAnswer;

    if (isCorrect) {
      examState.score += 10;
    }

    const feedbackArea = document.getElementById("pulau6-exam-feedback-area");
    if (feedbackArea) {
      feedbackArea.innerHTML = `
                <div class="feedback-pulau6-message ${
                  isCorrect ? "correct-pulau6" : "incorrect-pulau6"
                }">
                    ${isCorrect ? "✅ BENAR! +10 poin" : "❌ SALAH!"}
                    <div class="explanation-pulau6">${
                      question.explanation
                    }</div>
                </div>
                <div style="text-align: center; margin-top: 20px;">
                    <button class="btn-next-pulau6-exam" id="next-pulau6-exam-btn">
                        ${
                          examState.currentQuestion < 9
                            ? "⏭️ Soal Berikutnya"
                            : "🏁 Lihat Hasil"
                        }
                    </button>
                </div>
            `;
      const nextBtn = document.getElementById("next-pulau6-exam-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", nextExamQuestion);
      }
    }

    question.options.forEach((option) => {
      const optionElement = document.getElementById(
        `pulau6-option-${option.id}`
      );
      if (optionElement) {
        if (option.id === question.correctAnswer) {
          optionElement.classList.add("correct-pulau6-answer");
        } else if (option.id === examState.selectedAnswer && !isCorrect) {
          optionElement.classList.add("incorrect-pulau6-answer");
        }
      }
    });

    const submitBtn = document.getElementById("submit-pulau6-exam-btn");
    if (submitBtn) {
      submitBtn.disabled = true;
    }

    updateExamProgress();
  }

  function nextExamQuestion() {
    const nextIndex = examState.currentQuestion + 1;

    if (nextIndex < examState.questions.length) {
      showExamQuestion(nextIndex);
    } else {
      showExamResults();
    }
  }

  function showExamResults() {
    const finalScore = examState.score;

    const achievementPoints = Math.round((finalScore / 100) * 20);

    let grade = "";
    let message = "";
    let emoji = "";

    if (finalScore >= 90) {
      grade = "KAPTEN LEGENDARIS";
      message = "Luar biasa! Kamu menguasai semua konsep fluida statis!";
      emoji = "🏆";
    } else if (finalScore >= 70) {
      grade = "NAVIGATOR ULUNG";
      message = "Hebat! Hampir semua soal terjawab dengan benar.";
      emoji = "💎";
    } else if (finalScore >= 50) {
      grade = "KELASI BERPENGALAMAN";
      message = "Cukup baik, teruslah berlatih!";
      emoji = "⚓";
    } else {
      grade = "CALON BAJAK LAUT";
      message = "Perlu belajar lebih giat lagi!";
      emoji = "🌊";
    }

    const questionContainer = document.getElementById(
      "pulau6-exam-question-container"
    );
    const submitBtn = document.getElementById("submit-pulau6-exam-btn");

    if (submitBtn) submitBtn.style.display = "none";

    questionContainer.innerHTML = `
            <div class="final-pulau6-results">
                <h2>${emoji} UJIAN AKHIR SELESAI! ${emoji}</h2>
                <div class="final-pulau6-score">${finalScore}/100</div>
                <div class="grade-pulau6-message">${grade}</div>
                <p>${message}</p>
                
                <div class="achievement-pulau6-points">
                    <div class="points-pulau6-label">Poin Pencapaian:</div>
                    <div class="points-pulau6-value">+${achievementPoints} poin</div>
                    <small>Nilai ujian akhir mempengaruhi 20 poin di menu pencapaian</small>
                </div>

                <div class="score-pulau6-breakdown">
                    <div class="topic-pulau6-score">
                        <div class="topic-pulau6-name">Soal Dijawab</div>
                        <div class="topic-pulau6-value">10/10</div>
                    </div>
                    <div class="topic-pulau6-score">
                        <div class="topic-pulau6-name">Skor Akhir</div>
                        <div class="topic-pulau6-value">${finalScore}%</div>
                    </div>
                    <div class="topic-pulau6-score">
                        <div class="topic-pulau6-name">Kontribusi Nilai</div>
                        <div class="topic-pulau6-value">${achievementPoints}/20 poin</div>
                    </div>
                </div>

                <button class="btn-finish-pulau6-exam" id="finish-pulau6-exam-btn">
                    🗺️ Kembali ke Peta
                </button>
            </div>
        `;

    const finishBtn = document.getElementById("finish-pulau6-exam-btn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () =>
        finishFinalExam(achievementPoints)
      );
    }

    if (finalScore >= 70) {
      createExamConfetti();
    }

    examState.examCompleted = true;
  }

  function finishFinalExam(achievementPoints) {
    const examResults = {
      score: examState.score,
      achievementPoints: achievementPoints,
      completed: true,
      date: new Date().toLocaleString(),
    };
    localStorage.setItem("sfl_finalExam", JSON.stringify(examResults));
    const currentIsland = 6;
    if (!window.islandGameProgress[6]?.completed) {
      window.islandGameProgress[6] = {
        completed: true,
        score: achievementPoints,
      };
      saveIslandGameProgress();
      console.log(
        "✅ Progress game Pulau 6 disimpan:",
        window.islandGameProgress[6]
      );
    }

    if (window.adventureState) {
      window.adventureState.completedIslands = 6; 
      window.adventureState.currentIsland = 6;
      const progress = {
        currentIsland: 6,
        completedIslands: 6,
        adventureStarted: true,
      };
      localStorage.setItem("sfl_islandProgress", JSON.stringify(progress));
      console.log("✅ Adventure state updated for Pulau 6:", progress);
    }
    if (window.closeMateriPopup) {
      window.closeMateriPopup();
    }
    console.log("🔄 MEMPERBARUI UI REAL-TIME SEBELUM ALERT...");
    setTimeout(() => {
      updateAdventureStatus();
      updateFinalScoreDisplay();
      renderSeparateProgress();
      renderProgress();
      const scores = calculateFinalScore();
      console.log("🔍 DEBUG AFTER FINAL EXAM:");
      console.log("- Island progress score:", scores.islands);
      console.log("- Adventure state:", window.adventureState);
      console.log("- Game progress:", window.islandGameProgress);
    }, 100);
    setTimeout(() => {
      let message = "";
      let emoji = "🎉";
      let title = "Petualangan Selesai!";

      if (examState.score >= 80) {
        message =
          "Luar biasa! Kamu berhasil menyelesaikan seluruh petualangan fluida statis dengan gemilang!";
        emoji = "🏆";
        title = "KAPTEN LEGENDARIS!";
      } else if (examState.score >= 60) {
        message =
          "Hebat! Kamu berhasil menyelesaikan petualangan fluida statis dengan baik!";
        emoji = "💎";
        title = "NAVIGATOR ULUNG!";
      } else {
        message =
          "Selamat! Kamu telah menyelesaikan petualangan fluida statis!";
        emoji = "⭐";
        title = "PELAUT HEBAT!";
      }

      showPirateAlert({
        emoji: emoji,
        title: title,
        message: `${message}<br><br>🎯 Skor Ujian Akhir: <strong>${examState.score}/100</strong><br>⭐ Poin Pencapaian: <strong>+${achievementPoints}</strong><br>🏝️ Progress Pulau: <strong>6/6 (100%)</strong><br><br>Terima kasih telah menyelesaikan petualangan!`,
        showCancel: false,
        confirmText: "Lihat Pencapaian",
      }).then(() => {
        document
          .querySelectorAll(".page-section")
          .forEach((s) => s.classList.remove("active"));
        document.getElementById("progress").classList.add("active");
        setTimeout(() => {
          updateFinalScoreDisplay();
          console.log("✅ UI diperbarui setelah navigasi ke progress page");
          const finalScores = calculateFinalScore();
          console.log(
            "🎯 FINAL CHECK - Island progress:",
            finalScores.islands,
            "%"
          );
        }, 300);
      });
    }, 800); 

    console.log(
      `🎓 Ujian akhir selesai! Skor: ${examState.score}, Poin pencapaian: +${achievementPoints}`
    );
  }

  function createExamConfetti() {
    const confettiCount = 30;
    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement("div");
        confetti.className = "confetti-pulau6";
        confetti.style.cssText = `
                    position: fixed;
                    top: -10px;
                    left: ${Math.random() * 100}%;
                    width: 12px;
                    height: 12px;
                    background: ${
                      ["#fbbf24", "#f59e0b", "#3b82f6", "#ef4444", "#22c55e"][
                        Math.floor(Math.random() * 5)
                      ]
                    };
                    border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
                    animation: confetti-pulau6-fall ${
                      2 + Math.random() * 3
                    }s ease-in forwards;
                    z-index: 1000;
                    transform: rotate(${Math.random() * 360}deg);
                `;
        document.body.appendChild(confetti);

        setTimeout(() => {
          if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
          }
        }, 5000);
      }, i * 100);
    }
  }
}
window.createFinalExam = createFinalExam;
window.createFinalExam = createFinalExam;
window.startFinalExam = startFinalExam;
/* =========================================================== */
/*                   SISTEM SIMULASI                           */
/* =========================================================== */

function buildHydrostaticSim(container) {
  const controls = create("div", { class: "sim-controls" });
  controls.innerHTML = `<div class="small-muted">Pilih kedalaman menyelam:</div>
    <button data-depth="1">10m 🌊</button>
    <button data-depth="2" class="active">20m 🏴‍☠️</button>
    <button data-depth="3">30m 💰</button>
    <div style="margin-left:auto;" class="small-muted">ρ = 1025 kg/m³, g = 9.8 m/s²</div>
  `;
  container.appendChild(controls);

  const result = create("div", { class: "small-muted", html: "" });
  result.style.marginTop = "8px";
  container.appendChild(result);

  const waterBox = create("div", { class: "water-box" });
  waterBox.innerHTML = `<div class="wave"></div><div class="wave wave2"></div>`;
  container.appendChild(waterBox);

  const buttons = Array.from(controls.querySelectorAll("button[data-depth]"));
  const rho = 1025,
    g = 9.8;

  function setDepth(h) {
    const P = rho * g * h * 10;
    result.innerHTML = `<strong>Tekanan pada kedalaman ${
      h * 10
    } m: ${P.toLocaleString()} Pa (${(P / 1000).toFixed(2)} kPa)</strong>`;
    const waveEls = waterBox.querySelectorAll(".wave");
    const baseBottom = 0;
    waveEls.forEach((w, idx) => {
      const offset = (h - 1) * 20 + idx * 6;
      w.style.bottom = `${baseBottom + offset}px`;
      w.style.transform = `translateY(${-((h - 1) * 5)}px)`;
    });
  }

  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      buttons.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      setDepth(Number(b.dataset.depth));
    });
  });

  setDepth(2);
}

function buildPascalSim(container) {
  const info = create("div", {
    class: "small-muted",
    html: "Masukkan gaya kru (N) dan area katrol (cm²) untuk melihat gaya keluaran.",
  });
  container.appendChild(info);

  const controls = create("div", { class: "sim-controls" });
  controls.innerHTML = `Gaya kru: <input id="sfl_forceIn" type="number" value="50" style="width:90px; padding:6px; border-radius:6px; border:none;"/>
    Area A1 (cm²): <input id="sfl_area1" type="number" value="10" style="width:80px; padding:6px; border-radius:6px; border:none;"/>
    Area A2 (cm²): <input id="sfl_area2" type="number" value="100" style="width:80px; padding:6px; border-radius:6px; border:none;"/>
    <button id="sfl_calcPascal" class="btn pirate-btn">Hitung</button>`;
  container.appendChild(controls);

  const wrap = create("div", { class: "piston-wrap" });
  wrap.innerHTML = `<div class="piston" id="pistonSmall"><div class="rod"></div><div class="plate"></div></div>
                    <div class="piston" id="pistonLarge"><div class="rod"></div><div class="plate"></div></div>`;
  container.appendChild(wrap);

  const out = create("div", { class: "small-muted" });
  out.style.marginTop = "8px";
  container.appendChild(out);

  function calc() {
    const F1 = Number(document.getElementById("sfl_forceIn").value) || 0;
    const A1 = Number(document.getElementById("sfl_area1").value) || 1;
    const A2 = Number(document.getElementById("sfl_area2").value) || 1;
    const F2 = F1 * (A2 / A1);
    out.innerHTML = `<strong>Gaya angkat harta ≈ ${F2.toLocaleString()} N</strong> (F2 = F1 × A2/A1)`;

    const smallEl = document.getElementById("pistonSmall");
    const largeEl = document.getElementById("pistonLarge");
    const smallTranslate = Math.max(4, 30 - Math.min(28, F1 / 3));
    const largeTranslate = Math.max(4, 30 - Math.min(28, F2 / 30));
    smallEl.style.transform = `translateY(${smallTranslate}px)`;
    largeEl.style.transform = `translateY(${largeTranslate}px)`;
  }

  const btn = container.querySelector("#sfl_calcPascal");
  btn && btn.addEventListener("click", calc);
  calc();
}

function buildArchimedesSim(container) {
  const info = create("div", {
    class: "small-muted",
    html: "Masukkan massa kapal (kg) dan volume (m³). Sistem akan menghitung gaya apung.",
  });
  container.appendChild(info);

  const controls = create("div", { class: "sim-controls" });
  controls.innerHTML = `Massa kapal (kg): <input id="sfl_mass" type="number" value="2000" style="width:80px; padding:6px; border-radius:6px; border:none;"/>
    Volume (m³): <input id="sfl_vol" type="number" value="2.5" step="0.1" style="width:90px; padding:6px; border-radius:6px; border:none;"/>
    ρ air laut (kg/m³): <input id="sfl_rho" type="number" value="1025" style="width:90px; padding:6px; border-radius:6px; border:none;"/>
    <button id="sfl_calcArch" class="btn pirate-btn">Hitung</button>`;
  container.appendChild(controls);

  const demo = create("div", { class: "archimedes-demo" });
  demo.innerHTML = `<div style="flex:1"><div class="water-box" style="height:140px;"><div class="wave"></div></div></div><div class="object-box" id="sfl_objBox">⛵</div>`;
  container.appendChild(demo);

  const out = create("div", { class: "small-muted" });
  out.style.marginTop = "8px";
  container.appendChild(out);

  function calc() {
    const m = Number(document.getElementById("sfl_mass").value) || 0;
    const V = Number(document.getElementById("sfl_vol").value) || 0;
    const rho = Number(document.getElementById("sfl_rho").value) || 1025;
    const g = 9.8;
    const buoy = rho * g * V;
    const weight = m * g;
    out.innerHTML = `<strong>Gaya apung = ${buoy.toFixed(
      2
    )} N</strong>, Berat kapal = ${weight.toFixed(2)} N.`;
    const objBox = document.getElementById("sfl_objBox");
    if (buoy >= weight) {
      out.innerHTML += `<br><b>Kapal terapung! 🎉</b>`;
      objBox.style.transform = "translateY(-30px)";
    } else {
      out.innerHTML += `<br><b>Kapal tenggelam! 💀</b>`;
      objBox.style.transform = "translateY(20px)";
    }
  }

  const btn = container.querySelector("#sfl_calcArch");
  btn && btn.addEventListener("click", calc);
  calc();
}

function buildSurfaceTensionSim(container) {
  const info = create("div", {
    class: "small-muted",
    html: "Perlihatkan perbandingan tetesan (air murni vs air + sabun).",
  });
  container.appendChild(info);

  const demo = create("div");
  demo.style.marginTop = "12px";
  demo.innerHTML = `<div style="display:flex;gap:12px;align-items:center;">
    <div style="text-align:center">
      <div class="droplet" id="sfl_drop1"></div>
      <div class="small-muted">Air laut</div>
    </div>
    <div style="text-align:center">
      <div class="droplet" id="sfl_drop2" style="transform:scale(0.9)"></div>
      <div class="small-muted">Air + minyak</div>
    </div>
  </div>`;
  container.appendChild(demo);

  let t = 0;
  const tid = setInterval(() => {
    t++;
    const d1 = document.getElementById("sfl_drop1");
    const d2 = document.getElementById("sfl_drop2");
    if (d1) d1.style.transform = `scale(${1 + 0.03 * Math.sin(t / 5)})`;
    if (d2) d2.style.transform = `scale(${0.9 + 0.02 * Math.sin(t / 6)})`;
  }, 120);

  const popup = ensurePopupContainer();
  popup.dataset.tid = tid;
}

function buildAplikasiSim(container) {
  const info = create("div", {
    class: "small-muted",
    html: "Contoh aplikasi prinsip fluida statis di kapal bajak laut.",
  });
  container.appendChild(info);

  const cards = create("div");
  cards.style.display = "grid";
  cards.style.gridTemplateColumns = "repeat(auto-fit,minmax(180px,1fr))";
  cards.style.gap = "12px";
  cards.style.marginTop = "12px";
  cards.innerHTML = `
    <div style="background:rgba(255,255,255,0.06);padding:12px;border-radius:8px;">
      <strong>⚓ Katrol Angkat Harta</strong>
      <div class="small-muted">Menggunakan hukum Pascal untuk mengalikan gaya.</div>
    </div>
    <div style="background:rgba(255,255,255,0.06);padding:12px;border-radius:8px;">
      <strong>🚢 Kapal Laut</strong>
      <div class="small-muted">Gaya apung menahan berat kapal dan harta.</div>
    </div>
    <div style="background:rgba(255,255,255,0.06);padding:12px;border-radius:8px;">
      <strong>🌊 Pompa & Pipa Air</strong>
      <div class="small-muted">Tekanan digunakan untuk memindahkan air.</div>
    </div>
  `;
  container.appendChild(cards);
}

/* =========================================================== */
/*                   SISTEM PERHITUNGAN PULAU                 */
/* =========================================================== */

function calculatePressure() {
  const depthInput = document.getElementById("depthInput");
  const densityInput = document.getElementById("densityInput");
  const pressureResult = document.getElementById("pressureResult");

  if (!depthInput || !densityInput || !pressureResult) return;

  const depth = parseFloat(depthInput.value) || 0;
  const density = parseFloat(densityInput.value) || 1025;
  const g = 9.8;

  const pressure = density * g * depth;

  pressureResult.innerHTML = `
        Tekanan Hidrostatis: <strong>${pressure.toLocaleString()} Pa</strong><br>
        <small>(${(pressure / 1000).toFixed(1)} kPa | ${(
    pressure / 101325
  ).toFixed(2)} atm)</small>
    `;

  pressureResult.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    pressureResult.style.animation = "";
  }, 500);
}

function calculatePascal() {
  const forceInput = document.getElementById("forceInput");
  const area1Input = document.getElementById("area1Input");
  const area2Input = document.getElementById("area2Input");
  const pascalResult = document.getElementById("pascalResult");

  if (!forceInput || !area1Input || !area2Input || !pascalResult) return;

  const force1 = parseFloat(forceInput.value) || 0;
  const area1 = parseFloat(area1Input.value) || 0;
  const area2 = parseFloat(area2Input.value) || 0;

  if (area1 === 0) {
    pascalResult.innerHTML = `<strong style="color: #ff6b6b;">Error: Area piston kecil tidak boleh 0</strong>`;
    return;
  }

  const pressure = force1 / area1;
  const force2 = pressure * area2;
  const advantage = area2 / area1;

  pascalResult.innerHTML = `
        Gaya Output: <strong>${force2.toLocaleString()} N</strong><br>
        <small>Tekanan: ${pressure.toLocaleString()} Pa | Keuntungan Mekanis: ${advantage.toFixed(
    1
  )}x</small>
    `;

  pascalResult.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    pascalResult.style.animation = "";
  }, 500);
}

function calculateBuoyancy() {
  const objectDensityInput = document.getElementById("objectDensity");
  const waterDensityInput = document.getElementById("waterDensity");
  const objectVolumeInput = document.getElementById("objectVolume");
  const objectMassInput = document.getElementById("objectMass");
  const buoyancyResult = document.getElementById("buoyancyResult");

  if (
    !objectDensityInput ||
    !waterDensityInput ||
    !objectVolumeInput ||
    !buoyancyResult
  )
    return;

  const objectDensity = parseFloat(objectDensityInput.value) || 0;
  const waterDensity = parseFloat(waterDensityInput.value) || 1025;
  const volume = parseFloat(objectVolumeInput.value) || 0;
  const objectMass = parseFloat(objectMassInput.value) || 0;
  const g = 9.8;

  const buoyantForce = waterDensity * g * volume;
  const weight = objectMass > 0 ? objectMass * g : objectDensity * volume * g;

  let status = "";
  let statusEmoji = "";
  let statusColor = "";

  if (buoyantForce > weight) {
    status = "TERAPUNG";
    statusEmoji = "↑";
    statusColor = "#22c55e";
  } else if (buoyantForce === weight) {
    status = "MELAYANG";
    statusEmoji = "⏸️";
    statusColor = "#f59e0b";
  } else {
    status = "TENGGELAM";
    statusEmoji = "↓";
    statusColor = "#ef4444";
  }

  buoyancyResult.innerHTML = `
        Status: <strong style="color: ${statusColor}">${statusEmoji} ${status}</strong><br>
        <small>Gaya Apung: ${buoyantForce.toLocaleString()} N | Berat: ${weight.toLocaleString()} N</small>
    `;

  buoyancyResult.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    buoyancyResult.style.animation = "";
  }, 500);
}

function calculateViscosity() {
  const viscosityInput = document.getElementById("viscosityInput");
  const velocityGradientInput = document.getElementById(
    "velocityGradientInput"
  );
  const viscosityResult = document.getElementById("viscosityResult");

  if (!viscosityInput || !velocityGradientInput || !viscosityResult) return;

  const viscosity = parseFloat(viscosityInput.value) || 0;
  const velocityGradient = parseFloat(velocityGradientInput.value) || 0;

  const shearStress = viscosity * velocityGradient;

  viscosityResult.innerHTML = `
        Tegangan Geser: <strong>${shearStress.toFixed(3)} Pa</strong><br>
        <small>τ = μ × (dv/dy) = ${viscosity} × ${velocityGradient}</small>
    `;

  viscosityResult.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    viscosityResult.style.animation = "";
  }, 500);
}

function calculateSurfaceTension() {
  const forceInput = document.getElementById("surfaceForceInput");
  const lengthInput = document.getElementById("surfaceLengthInput");
  const surfaceTensionResult = document.getElementById("surfaceTensionResult");

  if (!forceInput || !lengthInput || !surfaceTensionResult) return;

  const force = parseFloat(forceInput.value) || 0;
  const length = parseFloat(lengthInput.value) || 0;

  if (length === 0) {
    surfaceTensionResult.innerHTML = `<strong style="color: #ff6b6b;">Error: Panjang tidak boleh 0</strong>`;
    return;
  }

  const surfaceTension = force / length;

  surfaceTensionResult.innerHTML = `
        Tegangan Permukaan: <strong>${surfaceTension.toFixed(
          3
        )} N/m</strong><br>
        <small>γ = F/L = ${force}/${length}</small>
    `;

  surfaceTensionResult.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    surfaceTensionResult.style.animation = "";
  }, 500);
}

function calculateIntegrated() {
  const shipMassInput = document.getElementById("shipMassInput");
  const waterDensityInput = document.getElementById("waterDensityInput");
  const depthInput2 = document.getElementById("depthInput2");
  const treasureWeightInput = document.getElementById("treasureWeightInput");
  const hydraulicRatioInput = document.getElementById("hydraulicRatioInput");
  const integratedResult = document.getElementById("integratedResult");

  if (
    !shipMassInput ||
    !waterDensityInput ||
    !depthInput2 ||
    !treasureWeightInput ||
    !hydraulicRatioInput ||
    !integratedResult
  )
    return;

  const shipMass = parseFloat(shipMassInput.value) || 0;
  const waterDensity = parseFloat(waterDensityInput.value) || 1025;
  const depth = parseFloat(depthInput2.value) || 0;
  const treasureWeight = parseFloat(treasureWeightInput.value) || 0;
  const hydraulicRatio = parseFloat(hydraulicRatioInput.value) || 0;
  const g = 9.8;
  const submergedVolume = shipMass / waterDensity;
  const pressure = waterDensity * g * depth;
  const inputForce = treasureWeight / hydraulicRatio;

  integratedResult.innerHTML = `
        <div style="text-align: left;">
            <strong>Hasil Perhitungan Terintegrasi:</strong><br>
            • Volume Tercelup: <strong>${submergedVolume.toFixed(
              2
            )} m³</strong><br>
            • Tekanan pada ${depth}m: <strong>${pressure.toLocaleString()} Pa</strong><br>
            • Gaya Input Hidrolik: <strong>${inputForce.toLocaleString()} N</strong><br>
            <small>Menggunakan semua rumus dari 5 pulau sebelumnya</small>
        </div>
    `;

  integratedResult.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    integratedResult.style.animation = "";
  }, 500);
}

/* =========================================================== */
/*              FUNGSI INISIALISASI PERHITUNGAN               */
/* =========================================================== */

function initCalculations() {
  const depthInput = document.getElementById("depthInput");
  const densityInput = document.getElementById("densityInput");
  if (depthInput && densityInput) {
    depthInput.addEventListener("input", calculatePressure);
    densityInput.addEventListener("input", calculatePressure);
  }
  const forceInput = document.getElementById("forceInput");
  const area1Input = document.getElementById("area1Input");
  const area2Input = document.getElementById("area2Input");
  if (forceInput && area1Input && area2Input) {
    forceInput.addEventListener("input", calculatePascal);
    area1Input.addEventListener("input", calculatePascal);
    area2Input.addEventListener("input", calculatePascal);
  }
  const objectDensityInput = document.getElementById("objectDensity");
  const waterDensityInput = document.getElementById("waterDensity");
  const objectVolumeInput = document.getElementById("objectVolume");
  const objectMassInput = document.getElementById("objectMass");
  if (objectDensityInput && waterDensityInput && objectVolumeInput) {
    objectDensityInput.addEventListener("input", calculateBuoyancy);
    waterDensityInput.addEventListener("input", calculateBuoyancy);
    objectVolumeInput.addEventListener("input", calculateBuoyancy);
    if (objectMassInput) {
      objectMassInput.addEventListener("input", calculateBuoyancy);
    }
  }
  const viscosityInput = document.getElementById("viscosityInput");
  const velocityGradientInput = document.getElementById(
    "velocityGradientInput"
  );
  if (viscosityInput && velocityGradientInput) {
    viscosityInput.addEventListener("input", calculateViscosity);
    velocityGradientInput.addEventListener("input", calculateViscosity);
  }
  const surfaceForceInput = document.getElementById("surfaceForceInput");
  const surfaceLengthInput = document.getElementById("surfaceLengthInput");
  if (surfaceForceInput && surfaceLengthInput) {
    surfaceForceInput.addEventListener("input", calculateSurfaceTension);
    surfaceLengthInput.addEventListener("input", calculateSurfaceTension);
  }
  const shipMassInput = document.getElementById("shipMassInput");
  const waterDensityInput2 = document.getElementById("waterDensityInput");
  const depthInput2 = document.getElementById("depthInput2");
  const treasureWeightInput = document.getElementById("treasureWeightInput");
  const hydraulicRatioInput = document.getElementById("hydraulicRatioInput");
  if (
    shipMassInput &&
    waterDensityInput2 &&
    depthInput2 &&
    treasureWeightInput &&
    hydraulicRatioInput
  ) {
    shipMassInput.addEventListener("input", calculateIntegrated);
    waterDensityInput2.addEventListener("input", calculateIntegrated);
    depthInput2.addEventListener("input", calculateIntegrated);
    treasureWeightInput.addEventListener("input", calculateIntegrated);
    hydraulicRatioInput.addEventListener("input", calculateIntegrated);
  }
}

function updateMateriWithCalculations(islandNumber) {
  const calculations = {
    1: `
            <div class="calculation-demo">
                <h5>🧮 Kalkulator Tekanan Hidrostatis</h5>
                <div class="demo-container">
                    <div class="input-group">
                        <label>Kedalaman (h):</label>
                        <input type="number" id="depthInput" value="10" min="0" max="100" step="1"> m
                    </div>
                    <div class="input-group">
                        <label>Massa Jenis Air Laut (ρ):</label>
                        <input type="number" id="densityInput" value="1025" min="800" max="1200" step="5"> kg/m³
                    </div>
                    <div class="result" id="pressureResult">
                        Tekanan Hidrostatis: <strong>0 Pa</strong>
                    </div>
                </div>
            </div>
        `,
    2: `
            <div class="calculation-demo">
                <h5>🧮 Kalkulator Hukum Pascal</h5>
                <div class="demo-container">
                    <div class="input-group">
                        <label>Gaya Input (F₁):</label>
                        <input type="number" id="forceInput" value="100" min="10" max="500" step="10"> N
                    </div>
                    <div class="input-group">
                        <label>Area Piston Kecil (A₁):</label>
                        <input type="number" id="area1Input" value="0.01" min="0.001" max="0.1" step="0.001"> m²
                    </div>
                    <div class="input-group">
                        <label>Area Piston Besar (A₂):</label>
                        <input type="number" id="area2Input" value="0.1" min="0.01" max="1" step="0.01"> m²
                    </div>
                    <div class="result" id="pascalResult">
                        Gaya Output: <strong>0 N</strong>
                    </div>
                </div>
            </div>
        `,
    3: `
            <div class="calculation-demo">
                <h5>🧮 Kalkulator Hukum Archimedes</h5>
                <div class="demo-container">
                    <div class="input-group">
                        <label>Massa Jenis Benda (ρ):</label>
                        <input type="number" id="objectDensity" value="500" min="100" max="2000" step="50"> kg/m³
                    </div>
                    <div class="input-group">
                        <label>Massa Jenis Air (ρ):</label>
                        <input type="number" id="waterDensity" value="1025" min="800" max="1200" step="5"> kg/m³
                    </div>
                    <div class="input-group">
                        <label>Volume Tercelup (V):</label>
                        <input type="number" id="objectVolume" value="2" min="0.1" max="10" step="0.1"> m³
                    </div>
                    <div class="input-group">
                        <label>Massa Benda (m):</label>
                        <input type="number" id="objectMass" value="1500" min="100" max="5000" step="100"> kg
                    </div>
                    <div class="result" id="buoyancyResult">
                        Status: <strong>-</strong>
                    </div>
                </div>
            </div>
        `,
    4: `
            <div class="calculation-demo">
                <h5>🧮 Kalkulator Viskositas</h5>
                <div class="demo-container">
                    <div class="input-group">
                        <label>Viskositas (μ):</label>
                        <input type="number" id="viscosityInput" value="0.1" min="0.001" max="1" step="0.01"> Pa·s
                    </div>
                    <div class="input-group">
                        <label>Gradien Kecepatan (dv/dy):</label>
                        <input type="number" id="velocityGradientInput" value="50" min="1" max="100" step="1"> s⁻¹
                    </div>
                    <div class="result" id="viscosityResult">
                        Tegangan Geser: <strong>0 Pa</strong>
                    </div>
                </div>
            </div>
        `,
    5: `
            <div class="calculation-demo">
                <h5>🧮 Kalkulator Tegangan Permukaan</h5>
                <div class="demo-container">
                    <div class="input-group">
                        <label>Gaya (F):</label>
                        <input type="number" id="surfaceForceInput" value="0.05" min="0.01" max="0.5" step="0.01"> N
                    </div>
                    <div class="input-group">
                        <label>Panjang (L):</label>
                        <input type="number" id="surfaceLengthInput" value="0.1" min="0.01" max="1" step="0.01"> m
                    </div>
                    <div class="result" id="surfaceTensionResult">
                        Tegangan Permukaan: <strong>0 N/m</strong>
                    </div>
                </div>
            </div>
        `,
    6: `
            <div class="calculation-demo">
                <h5>🧮 Kalkulator Terintegrasi</h5>
                <div class="demo-container">
                    <div class="input-group">
                        <label>Massa Kapal:</label>
                        <input type="number" id="shipMassInput" value="20000" min="1000" max="50000" step="1000"> kg
                    </div>
                    <div class="input-group">
                        <label>Massa Jenis Air Laut:</label>
                        <input type="number" id="waterDensityInput" value="1025" min="800" max="1200" step="5"> kg/m³
                    </div>
                    <div class="input-group">
                        <label>Kedalaman:</label>
                        <input type="number" id="depthInput2" value="20" min="1" max="100" step="1"> m
                    </div>
                    <div class="input-group">
                        <label>Berat Harta Karun:</label>
                        <input type="number" id="treasureWeightInput" value="5000" min="1000" max="10000" step="500"> N
                    </div>
                    <div class="input-group">
                        <label>Rasio Hidrolik:</label>
                        <input type="number" id="hydraulicRatioInput" value="10" min="2" max="20" step="1"> x
                    </div>
                    <div class="result" id="integratedResult">
                        Hasil: <strong>-</strong>
                    </div>
                </div>
            </div>
        `,
  };

  return calculations[islandNumber] || "";
}

document.addEventListener("DOMContentLoaded", function () {
  initCalculations();

  setTimeout(() => {
    calculatePressure();
    calculatePascal();
    calculateBuoyancy();
    calculateViscosity();
    calculateSurfaceTension();
    calculateIntegrated();
  }, 100);
});

/* =========================================================== */
/*                   SISTEM ANIMASI KAPAL                     */
/* =========================================================== */

function updateShipPosition() {
  const currentIsland = getCurrentIslandFromProgress(); 
  const pirateShip = document.getElementById("pirateShip");
  if (!pirateShip) return;
  pirateShip.classList.remove("moving");

  setTimeout(() => {
    pirateShip.classList.add("moving");
    const positions = {
      1: { left: "20%", top: "25%" },
      2: { left: "50%", top: "25%" },
      3: { left: "80%", top: "25%" },
      4: { left: "20%", top: "65%" },
      5: { left: "50%", top: "65%" },
      6: { left: "80%", top: "65%" },
    };

    const pos = positions[currentIsland];
    if (pos) {
      pirateShip.style.left = pos.left;
      pirateShip.style.top = pos.top;
      pirateShip.setAttribute("data-island", currentIsland);
    }
    setTimeout(() => {
      pirateShip.classList.remove("moving");
      pirateShip.classList.add("active-island");
    }, 1500);
  }, 100);
}

function getCurrentIslandFromProgress() {
  const savedProgress = localStorage.getItem("sfl_islandProgress");
  if (savedProgress) {
    const progress = JSON.parse(savedProgress);
    return progress.currentIsland || 1;
  }
  return 1;
}

function createWaterSplashes() {
  const pirateShip = document.getElementById("pirateShip");
  if (!pirateShip) return;

  const existingSplashes = document.querySelectorAll(".water-splash");
  existingSplashes.forEach((splash) => splash.remove());

  const splashCount = Math.floor(Math.random() * 3) + 3;

  for (let i = 0; i < splashCount; i++) {
    setTimeout(() => {
      const splash = document.createElement("div");
      splash.className = "water-splash";
      const angle = Math.random() * Math.PI * 2;
      const distance = 15 + Math.random() * 10;
      const x = Math.cos(angle) * distance;
      splash.style.left = `calc(50% + ${x}px)`;
      splash.style.bottom = "0px";
      splash.style.animationDelay = `${Math.random() * 0.5}s`;

      pirateShip.appendChild(splash);
      setTimeout(() => {
        if (splash.parentNode) {
          splash.parentNode.removeChild(splash);
        }
      }, 1500);
    }, i * 200);
  }
}

function startShipEffects() {
  setInterval(createWaterSplashes, 3000);
  updateShipPosition();
}

function resetShipPosition() {
  const pirateShip = document.getElementById("pirateShip");
  if (!pirateShip) return;

  pirateShip.classList.remove("active-island", "moving");

  setTimeout(() => {
    pirateShip.style.left = "20%";
    pirateShip.style.top = "25%";
    pirateShip.setAttribute("data-island", "1");
    pirateShip.classList.add("active-island");
    setTimeout(createWaterSplashes, 500);
  }, 500);
}

function updateShipOnIslandChange(islandNumber) {
  const pirateShip = document.getElementById("pirateShip");
  if (!pirateShip) return;

  pirateShip.classList.remove("moving");

  setTimeout(() => {
    pirateShip.classList.add("moving");

    const positions = {
      1: { left: "20%", top: "25%" },
      2: { left: "50%", top: "25%" },
      3: { left: "80%", top: "25%" },
      4: { left: "20%", top: "65%" },
      5: { left: "50%", top: "65%" },
      6: { left: "80%", top: "65%" },
    };

    const pos = positions[islandNumber];
    if (pos) {
      pirateShip.style.left = pos.left;
      pirateShip.style.top = pos.top;
      pirateShip.setAttribute("data-island", islandNumber);
    }

    setTimeout(() => {
      pirateShip.classList.remove("moving");
      pirateShip.classList.add("active-island");
      createWaterSplashes();
    }, 1500);
  }, 100);
}

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(() => {
    startShipEffects();
    const savedProgress = localStorage.getItem("sfl_islandProgress");
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      if (progress.currentIsland) {
        updateShipOnIslandChange(progress.currentIsland);
      }
    }
  }, 500);
});
const originalResetIslandProgress = window.resetIslandProgress;
window.resetIslandProgress = function () {
  if (originalResetIslandProgress) {
    originalResetIslandProgress();
  }
  resetShipPosition();
};

const originalCompleteIsland = window.completeIsland;
if (originalCompleteIsland) {
  window.completeIsland = function (islandNumber) {
    originalCompleteIsland(islandNumber);
    const nextIsland = islandNumber + 1;
    if (nextIsland <= 6) {
      setTimeout(() => {
        updateShipOnIslandChange(nextIsland);
      }, 1000);
    }
  };
}

/* =========================================================== */
/*           SISTEM LOCK UJIAN AKHIR PULAU 6                  */
/* =========================================================== */

function isPulau6GameCompleted() {
  return window.islandGameProgress[6]?.completed || false;
}

function updateFinalExamButton() {
  const finalExamBtn = document.querySelector(".final-exam-btn");
  const gameCompleted = isPulau6GameCompleted();

  console.log(
    `🔒 Status lock ujian akhir Pulau 6: ${
      gameCompleted ? "TERBUKA" : "TERKUNCI"
    }`
  );

  if (finalExamBtn) {
    if (gameCompleted) {
      finalExamBtn.disabled = false;
      finalExamBtn.innerHTML = "🏆 Ujian Akhir";
      finalExamBtn.classList.remove("btn-disabled");
      finalExamBtn.classList.add("treasure-btn");
      finalExamBtn.style.pointerEvents = "auto";
    } else {
      finalExamBtn.disabled = true;
      finalExamBtn.innerHTML = "🔒 Selesaikan Mini Game Dulu";
      finalExamBtn.classList.remove("treasure-btn");
      finalExamBtn.classList.add("btn-disabled");
      finalExamBtn.style.pointerEvents = "none";
    }
  }
}

function enhancePulau6Validation() {
  const originalOpenIslandContentWithValidation =
    window.openIslandContentWithValidation;

  if (originalOpenIslandContentWithValidation) {
    window.openIslandContentWithValidation = function (islandNumber) {
      if (islandNumber !== 6) {
        return originalOpenIslandContentWithValidation(islandNumber);
      }
      const popup = ensurePopupContainer();
      popup.setAttribute("aria-hidden", "false");

      const titleEl = document.getElementById("popupTitle");
      const bodyEl = document.getElementById("popupBody");

      if (!titleEl || !bodyEl) return;

      const islandData = getIslandData(islandNumber);

      titleEl.innerHTML = `<strong>${islandData.title}</strong>`;
      bodyEl.innerHTML = "";

      const guideSection = create("div", { class: "popup-section" });
      guideSection.innerHTML = `
                <div style="display:flex;align-items:center;gap:15px;margin-bottom:20px;padding:15px;background:rgba(139,69,19,0.2);border-radius:12px;border:2px solid #ffd700;">
                    <div style="font-size:3em">${islandData.guide.emoji}</div>
                    <div>
                        <div style="font-size:18px;font-weight:bold;color:#ffd700;">${islandData.guide.name}</div>
                        <div style="color:#fff;font-style:italic;">"${islandData.guide.message}"</div>
                    </div>
                </div>
            `;
      bodyEl.appendChild(guideSection);

      const gameStatusSection = create("div", { class: "popup-section" });
      const gameCompleted = isPulau6GameCompleted();
      const gameScore = window.islandGameProgress[6]?.score || 0;

      gameStatusSection.innerHTML = `
                <div style="padding:12px;border-radius:8px;background:rgba(255,255,255,0.1);margin-bottom:15px;">
                    <h4 style="color:#ffd700;margin-bottom:8px;">🎮 Status Tantangan Pulau 6</h4>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span>${
                          gameCompleted ? "✅ Selesai" : "❌ Belum Selesai"
                        }</span>
                        ${
                          gameCompleted
                            ? `<span style="color:#fbbf24;">⭐ ${gameScore} Poin Game</span>`
                            : ""
                        }
                    </div>
                    ${
                      !gameCompleted
                        ? `
                    <div style="margin-top:8px;padding:8px;background:rgba(255,0,0,0.1);border-radius:4px;border-left:3px solid #ef4444;">
                        <small style="color:#fca5a5;">⚠️ Selesaikan mini game dulu untuk membuka ujian akhir!</small>
                    </div>
                    `
                        : ""
                    }
                </div>
            `;
      bodyEl.appendChild(gameStatusSection);

      const materiSection = create("div", { class: "popup-section" });
      materiSection.innerHTML = `
                <h4 style="color:#ffd700;border-bottom:2px solid #ffd700;padding-bottom:8px;">📚 Ringkasan Materi</h4>
                <div style="color:#fff;line-height:1.6;padding:15px;background:rgba(255,255,255,0.05);border-radius:10px;">
                    ${islandData.materi}
                </div>
            `;
      bodyEl.appendChild(materiSection);

      const gameSection = create("div", { class: "popup-section" });
      gameSection.innerHTML = `
                <h4 style="color:#ffd700;border-bottom:2px solid #ffd700;padding-bottom:8px;">🎮 Tantangan Akhir</h4>
                <div style="color:#fff;line-height:1.6;padding:15px;background:rgba(255,255,255,0.05);border-radius:10px;">
                    ${islandData.gameDescription}
                </div>
            `;
      bodyEl.appendChild(gameSection);

      const actionSection = create("div", {
        class: "popup-section",
        style: "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;",
      });

      const startGameBtn = create("button", {
        class: "btn treasure-btn",
        style: "padding:12px 20px;font-size:16px;",
        html: "🎮 Mulai Mini Game",
      });

      startGameBtn.addEventListener("click", () => {
        closeMateriPopup();
        openIslandMiniGameWithCompletion(6);
      });

      actionSection.appendChild(startGameBtn);
      const finalExamBtn = create("button", {
        class: gameCompleted
          ? "btn treasure-btn final-exam-btn"
          : "btn btn-disabled final-exam-btn",
        style: "padding:12px 20px;font-size:16px;",
        html: gameCompleted ? "🏆 Ujian Akhir" : "🔒 Selesaikan Mini Game Dulu",
        disabled: !gameCompleted,
      });

      finalExamBtn.addEventListener("click", () => {
        if (gameCompleted) {
          startFinalExam();
        } else {
          showPirateAlert({
            emoji: "🔒",
            title: "Mini Game Belum Selesai!",
            message:
              "Kamu harus menyelesaikan mini game di Pulau 6 terlebih dahulu sebelum mengikuti ujian akhir!",
            showCancel: false,
            confirmText: "Mainkan Mini Game",
          }).then(() => {
            openIslandMiniGameWithCompletion(6);
          });
        }
      });

      actionSection.appendChild(finalExamBtn);

      bodyEl.appendChild(actionSection);

      window.currentPulau6ExamButton = finalExamBtn;
    };
  }
}

function enhancePulau6Completion() {
  const originalCompleteCurrentIslandGame = window.completeCurrentIslandGame;

  if (originalCompleteCurrentIslandGame) {
    window.completeCurrentIslandGame = function (score = 0) {
      const currentIsland =
        window.adventureState?.currentIsland || window.currentIslandGame || 1;

      console.log(`🔄 Enhance Pulau 6: Memproses game pulau ${currentIsland}`);
      const result = originalCompleteCurrentIslandGame.apply(this, arguments);
      if (currentIsland === 6) {
        console.log(
          "✅ Enhance Pulau 6: Game pulau 6 selesai, alert sudah ditangani di fungsi utama"
        );
      }

      return result;
    };
  }
}

function enhanceFinalExamValidation() {
  const originalStartFinalExam = window.startFinalExam;

  if (originalStartFinalExam) {
    window.startFinalExam = function () {
      if (!isPulau6GameCompleted()) {
        showPirateAlert({
          emoji: "🔒",
          title: "Akses Ditolak!",
          message:
            "Kamu harus menyelesaikan mini game di Pulau 6 terlebih dahulu sebelum mengikuti ujian akhir!",
          showCancel: false,
          confirmText: "Mainkan Mini Game",
        }).then(() => {
          openIslandContentWithValidation(6);
        });
        return;
      }
      originalStartFinalExam();
    };
  }
}

function initPulau6LockSystem() {
  console.log("🔒 Initializing Pulau 6 lock system...");
  enhancePulau6Validation();
  enhancePulau6Completion();
  enhanceFinalExamValidation();
  setInterval(() => {
    updateFinalExamButton();
  }, 2000);
  setTimeout(() => {
    updateFinalExamButton();
  }, 1000);

  console.log("✅ Sistem lock Pulau 6 diinisialisasi");
}

function addPulau6LockCSS() {
  if (document.getElementById("pulau6-lock-css")) return;

  // Pindahkan CSS string ke dalam fungsi
  const pulau6LockCSS = `
.final-exam-btn:disabled {
    background: linear-gradient(180deg, rgba(107, 114, 128, 0.4), rgba(75, 85, 99, 0.3)) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    border: 2px solid rgba(107, 114, 128, 0.6) !important;
    cursor: not-allowed !important;
    transform: none !important;
    pointer-events: none !important;
}

.pulau6-lock-message {
    background: rgba(239, 68, 68, 0.1) !important;
    border-left: 3px solid #ef4444 !important;
    padding: 10px !important;
    border-radius: 6px !important;
    margin: 10px 0 !important;
}
`;

  const style = document.createElement("style");
  style.id = "pulau6-lock-css";
  style.textContent = pulau6LockCSS;
  document.head.appendChild(style);
}

function enhanceResetForPulau6() {
  const originalFullAdventureReset = window.fullAdventureReset;

  if (originalFullAdventureReset) {
    window.fullAdventureReset = function () {
      originalFullAdventureReset();
      setTimeout(() => {
        updateFinalExamButton();
        console.log("🔄 Status lock Pulau 6 direset");
      }, 500);
    };
  }
}

enhanceResetForPulau6();


function integrateKrakenDuelSystem() {
    console.log("🔧 Integrating Kraken Duel System...");
    
    if (typeof initializeKrakenSystem === 'function') {
        initializeKrakenSystem();
        console.log("✅ Kraken Duel System integrated!");
    } else {
        console.warn("⚠️ Kraken system functions not available");
    }
}
