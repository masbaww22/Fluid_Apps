function createSurfaceTensionGame(container) {
    // Game State
    const gameState = {
        currentExperiment: null,
        gameCompleted: false,
        selectedObject: null,
        selectedLiquid: null,
        experiments: [
            {
                question: "TEMUKAN: Kombinasi benda dan cairan mana yang bisa mengapung murni karena tegangan permukaan?",
                hint: "Perhatikan massa benda dan tegangan permukaan cairan!",
                target: "F_tegangan ≥ F_berat",
            },
        ],
        objects: [
            {
                id: "ultra_needle",
                emoji: "📌",
                name: "Jarum Ultra Ringan",
                type: "needle",
                mass: 0.00005,
                effective_length: 0.025,
                description: "Jarum khusus yang sangat ringan",
            },
            {
                id: "needle",
                emoji: "📌",
                name: "Jarum Biasa",
                type: "needle",
                mass: 0.00015,
                effective_length: 0.02,
                description: "Jarum jahit standar",
            },
            {
                id: "razor",
                emoji: "🪒",
                name: "Silet",
                type: "razor",
                mass: 0.0003,
                effective_length: 0.022,
                description: "Silet cukur baru",
            },
            {
                id: "foil_coin",
                emoji: "🪙",
                name: "Koin Aluminium Tipis",
                type: "coin",
                mass: 0.0006,
                effective_length: 0.035,
                description: "Koin aluminium sangat tipis",
            },
            {
                id: "insect",
                emoji: "🕷️",
                name: "Serangga Air",
                type: "insect",
                mass: 0.00025,
                effective_length: 0.03,
                description: "Serangga dengan kaki panjang",
            },
        ],
        liquids: [
            {
                id: "pure_water",
                emoji: "💧",
                name: "Air Murni",
                surface_tension: 0.072,
                description: "Air destilasi murni",
            },
            {
                id: "salt_water",
                emoji: "🧂",
                name: "Air Garam",
                surface_tension: 0.075,
                description: "Air dengan konsentrasi garam",
            },
            {
                id: "soap_water",
                emoji: "🧼",
                name: "Air Sabun",
                surface_tension: 0.03,
                description: "Air dengan sabun (mengurangi γ)",
            },
            {
                id: "alcohol",
                emoji: "🍷",
                name: "Alkohol",
                surface_tension: 0.022,
                description: "Etanol 70%",
            },
            {
                id: "oil",
                emoji: "🛢️",
                name: "Minyak",
                surface_tension: 0.033,
                description: "Minyak sayur",
            },
        ],
        currentTreasure: {
            emoji: "💎",
            name: "Kristal Tegangan",
            value: 100,
        },
        attempts: 0,
        maxAttempts: 10,
    };

    // Inisialisasi game
    gameState.currentExperiment = gameState.experiments[0];

    // Inject CSS khusus untuk game ini
    injectSurfaceTensionGameCSS();

    // Game HTML
    const gameHTML = `
        <div class="surface-tension-game-container">
            <!-- Header Game -->
            <div class="game-header">
                <h3>🌊 MISI: Eksperimen Tegangan Permukaan!</h3>
                <div class="question-box">
                    <h4>🎯 TANTANGAN:</h4>
                    <p>${gameState.currentExperiment.question}</p>
                    <div class="hint">
                        💡 ${gameState.currentExperiment.hint}
                    </div>
                    <div class="target-formula">
                        <strong>Target: ${gameState.currentExperiment.target}</strong>
                    </div>
                </div>
            </div>

            <div class="game-content">
                <!-- Kolom Kiri: Simulasi & Cairan -->
                <div class="left-column">
                    <!-- Area Simulasi Tangki Air -->
                    <div class="simulation-area">
                        <div class="water-tank" id="waterTank">
                            <div class="water-surface">
                                <div class="surface-label">Permukaan Cairan</div>
                            </div>
                            <div class="water-body">
                                <div class="liquid-fill" id="liquidFill"></div>
                                <div class="floating-object" id="floatingObject">
                                    <div class="object-placeholder">?</div>
                                </div>
                                <div class="treasure-bottom" id="treasureBottom">
                                    <div class="treasure-emoji">${gameState.currentTreasure.emoji}</div>
                                    <div class="treasure-label">Harta Karun</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Pilih Cairan -->
                    <div class="selection-section-liquid">
                        <h4>💧 PILIH JENIS CAIRAN:</h4>
                        <div class="liquids-grid" id="liquidsGrid">
                            ${gameState.liquids.map(liquid => `
                                <div class="liquid-card" data-id="${liquid.id}">
                                    <div class="liquid-emoji">${liquid.emoji}</div>
                                    <div class="liquid-name">${liquid.name}</div>
                                    <div class="liquid-specs">
                                        <small>γ: ${liquid.surface_tension} N/m</small>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Kolom Kanan: Object & Perhitungan -->
                <div class="right-column">
                    <!-- Pilih Object -->
                    <div class="selection-section-object">
                        <h4>📌 PILIH BENDA:</h4>
                        <div class="objects-grid" id="objectsGrid">
                            ${gameState.objects.map(obj => `
                                <div class="object-card" data-id="${obj.id}">
                                    <div class="object-emoji">${obj.emoji}</div>
                                    <div class="object-name">${obj.name}</div>
                                    <div class="object-specs">
                                        <small>Massa: ${(obj.mass * 1000).toFixed(2)}g</small>
                                        <small>L: ${obj.effective_length}m</small>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Hasil Perhitungan -->
                    <div class="calculation-results">
                        <h4>🧮 HASIL PERHITUNGAN</h4>
                        <div id="calculationResults">
                            <div class="calculation-placeholder">
                                Pilih benda dan cairan untuk memulai perhitungan...
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Bagian Bawah: Full Width -->
                <div class="bottom-section">
                    <!-- Tombol Aksi UTAMA -->
                    <div class="action-section">
                        <button class="btn treasure-btn" id="testExperimentBtn" disabled>
                            <span class="btn-icon">🧪</span>
                            <span class="btn-text">Test Eksperimen</span>
                        </button>
                        <button class="btn back-to-map-btn" id="backToGameMapBtn">
                            <span class="btn-icon">🗺️</span>
                            <span class="btn-text">Kembali ke Peta</span>
                        </button>
                    </div>

                    <!-- Status Percobaan -->
                    <div class="attempts-counter">
                        <span>Percobaan: </span>
                        <span id="attemptsCount">${gameState.attempts}/${gameState.maxAttempts}</span>
                    </div>

                    <!-- Feedback Game -->
                    <div class="game-feedback" id="gameFeedback">
                        <div class="feedback-message">
                            Temukan kombinasi yang tepat untuk mengangkat harta karun!
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = gameHTML;
    initializeGame();

    // Event Listeners
    document.querySelectorAll(".object-card").forEach((card) => {
        card.addEventListener("click", selectObject);
    });

    document.querySelectorAll(".liquid-card").forEach((card) => {
        card.addEventListener("click", selectLiquid);
    });

    document.getElementById("testExperimentBtn").addEventListener("click", testExperiment);
    document.getElementById("backToGameMapBtn").addEventListener("click", () => {
    
    // 1️⃣ Cek apakah game ini dibuka dari Puzzle Chamber
    if (window.fromPuzzleChamber) {
        console.log("🔙 Tombol Kembali ke Peta diklik dari Puzzle Chamber");
        
        // 2️⃣ Tutup popup/mini game
        if (window.closeMateriPopup) {
        window.closeMateriPopup(); // Ini yang nutup popup game
        }
        
        // 3️⃣ Tunggu sebentar agar popup tertutup (200ms)
        setTimeout(() => {
        // 4️⃣ Reset flag
        window.fromPuzzleChamber = false;
        
        // 5️⃣ Tampilkan kembali Puzzle Menu
        if (window.showPuzzleMenu && typeof window.showPuzzleMenu === 'function') {
            window.showPuzzleMenu(); // Ini yang munculin Puzzle Menu lagi
            console.log("✅ Puzzle Menu ditampilkan kembali");
        }
        }, 200);
        
        return; // HENTIKAN di sini, jangan lanjut ke kode bawah
    }
    
    // 6️⃣ JIKA BUKAN dari Puzzle Chamber, tutup normal
    if (window.closeMateriPopup) {
        window.closeMateriPopup();
    }
    });

    // Fungsi-fungsi game
    function initializeGame() {
        gameState.selectedObject = null;
        gameState.selectedLiquid = null;
        updateSelectionUI();
        updateCalculationDisplay();
    }

    function selectObject(event) {
        const objectId = event.currentTarget.getAttribute("data-id");
        gameState.selectedObject = gameState.objects.find(obj => obj.id === objectId);
        
        document.querySelectorAll(".object-card").forEach((card) => {
            card.classList.remove("selected");
        });
        event.currentTarget.classList.add("selected");

        updateSelectionUI();
        updateCalculationDisplay();
    }

    function selectLiquid(event) {
        const liquidId = event.currentTarget.getAttribute("data-id");
        gameState.selectedLiquid = gameState.liquids.find(liq => liq.id === liquidId);

        document.querySelectorAll(".liquid-card").forEach((card) => {
            card.classList.remove("selected");
        });
        event.currentTarget.classList.add("selected");

        updateSelectionUI();
        updateCalculationDisplay();
    }

    function updateSelectionUI() {
        const testBtn = document.getElementById("testExperimentBtn");
        const hasSelection = gameState.selectedObject && gameState.selectedLiquid;

        if (testBtn) {
            testBtn.disabled = !hasSelection;
            if (hasSelection) {
                testBtn.classList.remove("btn-disabled");
            } else {
                testBtn.classList.add("btn-disabled");
            }
        }
    }

    function updateCalculationDisplay() {
        const resultsDiv = document.getElementById("calculationResults");

        if (!gameState.selectedObject || !gameState.selectedLiquid) {
            if (resultsDiv) {
                resultsDiv.innerHTML = `
                    <div class="calculation-placeholder">
                        Pilih benda dan cairan untuk memulai perhitungan...
                    </div>
                `;
            }
            return;
        }

        const obj = gameState.selectedObject;
        const liq = gameState.selectedLiquid;
        const F_surface = liq.surface_tension * obj.effective_length;
        const F_weight = obj.mass * 9.8;
        const canFloat = F_surface >= F_weight;

        if (resultsDiv) {
            resultsDiv.innerHTML = `
                <div class="calculation-details">
                    <div class="calc-item">
                        <span class="calc-label">F_tegangan = γ × L:</span>
                        <span class="calc-value">${liq.surface_tension} × ${obj.effective_length} = <strong>${F_surface.toFixed(6)} N</strong></span>
                    </div>
                    <div class="calc-item">
                        <span class="calc-label">F_berat = m × g:</span>
                        <span class="calc-value">${obj.mass} × 9.8 = <strong>${F_weight.toFixed(6)} N</strong></span>
                    </div>
                    <div class="calc-comparison ${canFloat ? "success" : "error"}">
                        <span class="calc-label">Hasil:</span>
                        <span class="calc-value">
                            F_tegangan (${F_surface.toFixed(6)} N) 
                            ${canFloat ? "≥" : "<"} 
                            F_berat (${F_weight.toFixed(6)} N)
                            → <strong>${canFloat ? "MENGAPUNG!" : "TENGGELAM"}</strong>
                        </span>
                    </div>
                </div>
            `;
        }
    }

    function testExperiment() {
        if (!gameState.selectedObject || !gameState.selectedLiquid) return;
        if (gameState.gameCompleted) return;

        gameState.attempts++;
        const attemptsCount = document.getElementById("attemptsCount");
        if (attemptsCount) {
            attemptsCount.textContent = `${gameState.attempts}/${gameState.maxAttempts}`;
        }

        const obj = gameState.selectedObject;
        const liq = gameState.selectedLiquid;
        const F_surface = liq.surface_tension * obj.effective_length;
        const F_weight = obj.mass * 9.8;
        const canFloat = F_surface >= F_weight;

        animateExperiment(obj, liq, canFloat);
        const isWinningCombo = obj.id === "ultra_needle" && liq.id === "pure_water";

        if (isWinningCombo && canFloat) {
            gameState.gameCompleted = true;
            setTimeout(() => {
                completeExperimentSuccess(obj, liq);
            }, 2000);
        } else {
            setTimeout(() => {
                showExperimentFeedback(canFloat, isWinningCombo);
            }, 1500);
        }
        
        if (gameState.attempts >= gameState.maxAttempts && !gameState.gameCompleted) {
            setTimeout(() => {
                showGameOver();
            }, 2000);
        }
    }

    function animateExperiment(object, liquid, canFloat) {
        const floatingObject = document.getElementById("floatingObject");
        const liquidFill = document.getElementById("liquidFill");
        const waterTank = document.getElementById("waterTank");
        
        if (liquidFill) liquidFill.style.background = getLiquidColor(liquid.id);
        if (waterTank) waterTank.classList.add("experiment-active");
        
        if (floatingObject) {
            floatingObject.innerHTML = `<div class="object-emoji-large">${object.emoji}</div>`;
            floatingObject.style.opacity = "1";
            
            if (canFloat) {
                floatingObject.style.animation = "floatAnimation 2s ease-in-out";
                floatingObject.style.top = "30%";
            } else {
                floatingObject.style.animation = "sinkAnimation 2s ease-in forwards";
                floatingObject.style.top = "70%";
            }
        }

        createRippleEffect();
    }

    function getLiquidColor(liquidId) {
        const colors = {
            pure_water: "linear-gradient(to bottom, #3b82f6, #60a5fa)",
            salt_water: "linear-gradient(to bottom, #1d4ed8, #3b82f6)",
            soap_water: "linear-gradient(to bottom, #a5b4fc, #c7d2fe)",
            alcohol: "linear-gradient(to bottom, #fbbf24, #fcd34d)",
            oil: "linear-gradient(to bottom, #84cc16, #a3e635)",
        };
        return colors[liquidId] || colors["pure_water"];
    }

    function createRippleEffect() {
        const waterTank = document.getElementById("waterTank");
        if (!waterTank) return;

        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const ripple = document.createElement("div");
                ripple.className = "water-ripple";
                ripple.style.cssText = `
                    position: absolute;
                    top: 30%;
                    left: 50%;
                    width: 20px;
                    height: 20px;
                    border: 2px solid rgba(255,255,255,0.6);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    animation: rippleExpand 1s ease-out forwards;
                    pointer-events: none;
                `;
                waterTank.appendChild(ripple);

                setTimeout(() => {
                    if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
                }, 1000);
            }, i * 300);
        }
    }

    function showExperimentFeedback(canFloat, isWinningCombo) {
        const feedback = document.getElementById("gameFeedback");
        if (!feedback) return;

        const obj = gameState.selectedObject;
        const liq = gameState.selectedLiquid;

        if (isWinningCombo) {
            feedback.innerHTML = `
                <div class="success-feedback">
                    <div class="feedback-emoji">🎉</div>
                    <h3>KOMBINASI TEPAT!</h3>
                    <p>${obj.emoji} ${obj.name} + ${liq.emoji} ${liq.name}</p>
                    <p>F_tegangan ≥ F_berat → MENGAPUNG!</p>
                </div>
            `;
        } else if (canFloat) {
            feedback.innerHTML = `
                <div class="partial-feedback">
                    <div class="feedback-emoji">⚠️</div>
                    <h3>MENGAPUNG TAPI...</h3>
                    <p>Kombinasi ini mengapung, tapi bukan yang optimal untuk mengangkat harta!</p>
                    <p>Cari kombinasi dengan margin terbesar!</p>
                </div>
            `;
        } else {
            feedback.innerHTML = `
                <div class="error-feedback">
                    <div class="feedback-emoji">❌</div>
                    <h3>TENGGELAM!</h3>
                    <p>F_tegangan < F_berat</p>
                    <p>Coba benda yang lebih ringan atau cairan dengan γ lebih tinggi!</p>
                </div>
            `;
        }
    }

    function completeExperimentSuccess(object, liquid) {
        const feedback = document.getElementById("gameFeedback");
        const testBtn = document.getElementById("testExperimentBtn");
        
        if (testBtn) {
            testBtn.disabled = true;
            testBtn.classList.add("completed");
        }
        
        if (feedback) {
            feedback.innerHTML = `
                <div class="victory-message">
                    <div class="victory-emoji">🏆</div>
                    <h3>EKSPERIMEN BERHASIL!</h3>
                    <p>Kamu menemukan kombinasi optimal!</p>
                    <p>${object.emoji} ${object.name} + ${liquid.emoji} ${liquid.name}</p>
                    <p>${gameState.currentTreasure.emoji} ${gameState.currentTreasure.name} senilai ${gameState.currentTreasure.value} poin!</p>
                    <p><small>🎮 Kembali ke peta untuk lanjut ke pulau berikutnya!</small></p>
                </div>
            `;
        }

        createVictoryEffects();

        const currentIsland = window.currentIslandGame || window.adventureState?.currentIsland || 5;
        const alreadyCompleted = window.islandGameProgress?.[currentIsland]?.completed || false;

        if (!alreadyCompleted && window.completeCurrentIslandGame) {
            window.completeCurrentIslandGame(gameState.currentTreasure.value);
        }
    }

    function showGameOver() {
        const feedback = document.getElementById("gameFeedback");
        const testBtn = document.getElementById("testExperimentBtn");

        if (testBtn) testBtn.disabled = true;

        if (feedback) {
            feedback.innerHTML = `
                <div class="game-over-message">
                    <div class="game-over-emoji">💀</div>
                    <h3>PERCOBAAN HABIS!</h3>
                    <p>Kombinasi yang tepat adalah:</p>
                    <p><strong>📌 Jarum Ultra Ringan + 💧 Air Murni</strong></p>
                    <p>F_tegangan = 0.072 × 0.025 = 0.001800 N</p>
                    <p>F_berat = 0.00005 × 9.8 = 0.000490 N</p>
                    <p>→ MENGAPUNG!</p>
                    <button class="btn treasure-btn" id="retryBtn" style="margin-top: 15px;">
                        <span class="btn-icon">🔄</span>
                        <span class="btn-text">Coba Lagi</span>
                    </button>
                </div>
            `;
        }

        const retryBtn = document.getElementById("retryBtn");
        if (retryBtn) {
            retryBtn.addEventListener("click", () => {
                initializeGame();
                if (feedback) {
                    feedback.innerHTML = '<div class="feedback-message">Temukan kombinasi yang tepat!</div>';
                }
            });
        }
    }

    function createVictoryEffects() {
        const simulationArea = document.querySelector(".simulation-area");
        if (!simulationArea) return;

        const confettiCount = 20;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement("div");
                confetti.className = "confetti";
                confetti.style.cssText = `
                    position: absolute;
                    top: ${20 + Math.random() * 60}%;
                    left: ${Math.random() * 100}%;
                    font-size: 16px;
                    animation: surfaceConfettiFall ${1 + Math.random() * 2}s ease-in forwards;
                    z-index: 100;
                `;
                confetti.textContent = ["✨", "⭐", "🎉", "🏆"][Math.floor(Math.random() * 4)];
                simulationArea.appendChild(confetti);

                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 3000);
            }, i * 150);
        }
    }
}

function injectSurfaceTensionGameCSS() {
    if (document.getElementById('surface-tension-game-css')) return;
    const link = document.createElement('link');
    link.id = 'surface-tension-game-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'surface-tension-game.css';
    
    document.head.appendChild(link);
}
window.createSurfaceTensionGame = createSurfaceTensionGame;s