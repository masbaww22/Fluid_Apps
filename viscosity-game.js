function createViscosityGame(container) {
    // Game State
    const gameState = {
        currentRace: null,
        gameCompleted: false,
        selectedAngle: 30,
        currentTreasure: null,
        fluids: [
            {
                name: "Air",
                emoji: "💧",
                viscosity: 1,
                color: "#3b82f6",
                baseSpeed: 100,
                value: 100,
            },
            {
                name: "Minyak",
                emoji: "🛢️",
                viscosity: 5,
                color: "#f59e0b",
                baseSpeed: 40,
                value: 110,
            },
            {
                name: "Madu",
                emoji: "🍯",
                viscosity: 10,
                color: "#d97706",
                baseSpeed: 20,
                value: 120,
            },
        ],
        treasures: [
            { emoji: "🏆", name: "Piala Viskositas", value: 100 },
            { emoji: "⚗️", name: "Labu Ajaib", value: 110 },
            { emoji: "🔬", name: "Mikroskop Emas", value: 120 },
            { emoji: "💎", name: "Kristal Viskos", value: 130 },
        ],
        races: [
            {
                question: "AMATI: Fluida mana yang paling CEPAT sampai finish?",
                hint: "Perhatikan hubungan antara kekentalan dan kecepatan aliran!",
            },
            {
                question: "UJI: Bagaimana pengaruh sudut track terhadap kecepatan?",
                hint: "Coba ubah sudut track dan lihat perubahannya!",
            },
            {
                question: "BANDINGKAN: Urutkan fluida dari yang PALING LAMBAT ke CEPAT!",
                hint: "Viskositas tinggi = aliran lambat, viskositas rendah = aliran cepat",
            },
        ],
    };

    // Inisialisasi game
    gameState.currentRace = gameState.races[Math.floor(Math.random() * gameState.races.length)];
    gameState.currentTreasure = gameState.treasures[Math.floor(Math.random() * gameState.treasures.length)];

    // Inject CSS khusus untuk game ini
    injectViscosityGameCSS();

    // Game HTML
    const gameHTML = `
        <div class="viscosity-game-container">
            <!-- Header Game dengan Instruksi -->
            <div class="game-header">
                <h3>🏃‍♂️ MISI: Balap Fluida & Amati Viskositas!</h3>
                <div class="question-box">
                    <h4>🎯 TUGAS:</h4>
                    <p>${gameState.currentRace.question}</p>
                    <div class="hint">
                        💡 ${gameState.currentRace.hint}
                    </div>
                </div>
            </div>

            <div class="game-content">
                <!-- Kolom Kiri: Race Track & Kontrol -->
                <div class="race-column">
                    <!-- Race Track -->
                    <div class="race-track-container">
                        <div class="race-track" id="raceTrack">
                            <!-- Finish Line -->
                            <div class="finish-line">
                                <div class="finish-flag">🏁</div>
                                <div class="finish-text">FINISH</div>
                            </div>
                            
                            <!-- Fluid Lanes -->
                            ${gameState.fluids.map((fluid, index) => `
                                <div class="race-lane" data-fluid="${fluid.name}">
                                    <div class="lane-label">
                                        
                                    </div>
                                    <div class="track-path">
                                        <div class="fluid-racer" id="racer${index}" 
                                             style="background: ${fluid.color}; border-color: ${fluid.color}">
                                            <div class="racer-emoji">${fluid.emoji}</div>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                            
                            <!-- Start Line -->
                            <div class="start-line">
                                <div class="start-text">START</div>
                            </div>
                        </div>
                    </div>

                    <!-- Kontrol Sudut -->
                    <div class="angle-control-section">
                        <h4>🎚️ Atur Sudut Track:</h4>
                        <div class="slider-container">
                            <input type="range" id="angleSlider" min="15" max="45" value="30" class="angle-slider">
                            <div class="angle-value">
                                <span id="angleValue">30°</span>
                            </div>
                        </div>
                        <div class="angle-visual">
                            <div class="track-visual" id="trackVisual"></div>
                        </div>
                    </div>
                     <!-- Status Game -->
                    <div class="answer-status">
                        <h4>🎯 STATUS MISI</h4>
                        <div id="gameStatusDisplay">
                            Siap untuk balap fluida!
                        </div>
                    </div>
                </div>

                <!-- Kolom Kanan: Info & Tombol Aksi -->
                <div class="info-column">
                    <!-- Data Fluida -->
                    <div class="status-card">
                        <h4>📊 DATA FLUIDA</h4>
                        ${gameState.fluids.map(fluid => `
                            <div class="status-item">
                                <span class="status-label">
                                    <span class="fluid-badge" style="background: ${fluid.color}">
                                        ${fluid.emoji} ${fluid.name}
                                    </span>
                                </span>
                                <span class="status-value">
                                    Viskositas: ${fluid.viscosity}x
                                </span>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Tombol Aksi Utama -->
                    <div class="action-buttons-section">
                        <h4>🎮 KONTROL GAME</h4>
                        <div class="main-action-buttons">
                            <button class="btn treasure-btn race-action-btn" id="startRaceBtn">
                                <span class="btn-icon">🏁</span>
                                <span class="btn-text">START RACE!</span>
                            </button>
                            
                            <button class="btn treasure-btn race-action-btn" id="submitObservationBtn" disabled>
                                <span class="btn-icon">🔍</span>
                                <span class="btn-text">Submit Observasi</span>
                            </button>

                            <button class="btn back-to-map-btn" id="backToGameMapBtn">
                                <span class="btn-icon">🗺️</span>
                                <span class="btn-text">Kembali ke Peta</span>
                            </button>
                        </div>
                    </div>

                    <!-- Hasil Observasi -->
                    <div class="observation-card">
                        <h4>🔍 HASIL OBSERVASI</h4>
                        <div id="observationResult">
                            <div class="observation-placeholder">
                                Selesaikan race dan submit observasimu!
                            </div>
                        </div>
                    </div>

                   
                </div>
            </div>
        </div>
    `;

    container.innerHTML = gameHTML;
    updateTrackVisual();

    // Event Listeners
    document.getElementById("angleSlider").addEventListener("input", handleAngleChange);
    document.getElementById("startRaceBtn").addEventListener("click", startRace);
    document.getElementById("submitObservationBtn").addEventListener("click", submitObservation);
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

    // Game variables
    let raceCompleted = false;
    let raceResults = [];

    // Fungsi-fungsi game
    function handleAngleChange(event) {
        gameState.selectedAngle = parseInt(event.target.value);
        document.getElementById("angleValue").textContent = `${gameState.selectedAngle}°`;
        updateTrackVisual();
    }

    function updateTrackVisual() {
        const trackVisual = document.getElementById("trackVisual");
        if (trackVisual) {
            const angle = gameState.selectedAngle;
            trackVisual.style.transform = `rotate(${angle}deg)`;
            trackVisual.title = `Sudut Track: ${angle}°`;
        }
    }

    function startRace() {
        if (raceCompleted) return;

        const startBtn = document.getElementById("startRaceBtn");
        const submitBtn = document.getElementById("submitObservationBtn");
        const angleSlider = document.getElementById("angleSlider");
        
        if (startBtn) startBtn.disabled = true;
        if (angleSlider) angleSlider.disabled = true;

        resetRacers();
        raceResults = calculateRaceResults();
        animateRace(raceResults);
        
        const gameStatus = document.getElementById("gameStatusDisplay");
        if (gameStatus) {
            gameStatus.innerHTML = `
                <div style="color: #f59e0b; font-weight: bold;">
                    🏃‍♂️ Race sedang berlangsung...
                </div>
            `;
        }
    }

    function calculateRaceResults() {
        const angleFactor = gameState.selectedAngle / 30;

        return gameState.fluids
            .map((fluid) => {
                const raceSpeed = (fluid.baseSpeed / fluid.viscosity) * angleFactor;
                const raceTime = 1000 / raceSpeed;

                return {
                    ...fluid,
                    raceSpeed: raceSpeed,
                    raceTime: raceTime,
                    position: 0,
                };
            })
            .sort((a, b) => a.raceTime - b.raceTime);
    }

    function animateRace(results) {
        const racers = gameState.fluids.map((_, index) =>
            document.getElementById(`racer${index}`)
        );

        let completedRacers = 0;
        const totalRacers = racers.length;

        results.forEach((result, index) => {
            const racer = racers[index];
            const duration = result.raceTime * 10;
            
            setTimeout(() => {
                if (racer) {
                    racer.style.transition = `transform ${duration}ms linear`;
                    racer.style.transform = "translateX(280px)";
                    createFluidParticles(racer, result.color);
                }
            }, index * 500);
            
            setTimeout(() => {
                completedRacers++;
                if (racer) racer.classList.add("finished");
                createFinishEffect(racer);
                
                if (completedRacers === totalRacers) {
                    onRaceComplete(results);
                }
            }, duration + index * 500);
        });
    }

    function onRaceComplete(results) {
        raceCompleted = true;
        const startBtn = document.getElementById("startRaceBtn");
        const submitBtn = document.getElementById("submitObservationBtn");
        
        if (submitBtn) submitBtn.disabled = false;

        showRaceResults(results);
        
        const gameStatus = document.getElementById("gameStatusDisplay");
        if (gameStatus) {
            gameStatus.innerHTML = `
                <div style="color: #22c55e; font-weight: bold;">
                    ✅ Race selesai! Submit observasi
                </div>
            `;
        }
    }

    function showRaceResults(results) {
        const observationResult = document.getElementById("observationResult");
        if (!observationResult) return;

        const winner = results[0];
        const loser = results[results.length - 1];

        observationResult.innerHTML = `
            <div class="race-results">
                <div class="result-item winner">
                    <span class="result-emoji">🥇</span>
                    <span class="result-text">
                        <strong>${winner.name}</strong> paling CEPAT
                        <br><small>Viskositas rendah (${winner.viscosity}x)</small>
                    </span>
                </div>
                
                <div class="result-item loser">
                    <span class="result-emoji">🐌</span>
                    <span class="result-text">
                        <strong>${loser.name}</strong> paling LAMBAT  
                        <br><small>Viskositas tinggi (${loser.viscosity}x)</small>
                    </span>
                </div>

              
            </div>
        `;
    }

    function submitObservation() {
        if (!raceCompleted) return;

        const submitBtn = document.getElementById("submitObservationBtn");
        gameState.gameCompleted = true;
        
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.classList.add("completed");
        }
        
        const currentIsland = window.currentIslandGame || window.adventureState?.currentIsland || 4;
        const alreadyCompleted = window.islandGameProgress?.[currentIsland]?.completed || false;

        if (!alreadyCompleted && window.completeCurrentIslandGame) {
            window.completeCurrentIslandGame(gameState.currentTreasure.value);
        }
        
        const gameStatus = document.getElementById("gameStatusDisplay");
        if (gameStatus) {
            gameStatus.innerHTML = `
                <div class="victory-message">
                    <div class="victory-emoji">🎉</div>
                    <h3>OBSERVASI BERHASIL!</h3>
                    <p>Kamu memahami hubungan viskositas dan kecepatan aliran!</p>
                    <p>${gameState.currentTreasure.emoji} ${gameState.currentTreasure.name} senilai ${gameState.currentTreasure.value} poin!</p>
                    <p><small>🎮 Kembali ke peta untuk lanjut ke pulau berikutnya!</small></p>
                </div>
            `;
        }

        createConfettiEffect();
    }

    function resetRacers() {
        gameState.fluids.forEach((_, index) => {
            const racer = document.getElementById(`racer${index}`);
            if (racer) {
                racer.style.transform = "translateX(0)";
                racer.classList.remove("finished");
            }
        });
    }

    function createFluidParticles(racer, color) {
        if (!racer) return;

        const particleCount = 3;

        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const particle = document.createElement("div");
                particle.className = "fluid-particle";
                particle.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: ${color};
                    border-radius: 50%;
                    top: 50%;
                    left: 100%;
                    opacity: 0.7;
                    animation: particleFloat 1s ease-out forwards;
                `;

                racer.appendChild(particle);

                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1000);
            }, i * 300);
        }
    }

    function createFinishEffect(racer) {
        if (!racer) return;

        const effect = document.createElement("div");
        effect.className = "finish-effect";
        effect.innerHTML = "✨";
        effect.style.cssText = `
            position: absolute;
            font-size: 16px;
            animation: finishPop 0.5s ease-out;
            z-index: 10;
        `;

        racer.appendChild(effect);

        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 500);
    }

    function createConfettiEffect() {
        const trackContainer = document.querySelector(".race-track-container");
        if (!trackContainer) return;

        const confettiCount = 15;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement("div");
                confetti.className = "confetti";
                confetti.style.cssText = `
                    position: absolute;
                    top: ${50 + Math.random() * 100}px;
                    left: ${Math.random() * 100}%;
                    font-size: 16px;
                    animation: viscosityConfettiFall ${1 + Math.random() * 2}s ease-in forwards;
                    z-index: 100;
                `;
                confetti.textContent = ["✨", "⭐", "🎉", "🏆"][Math.floor(Math.random() * 4)];
                trackContainer.appendChild(confetti);

                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 3000);
            }, i * 150);
        }
    }
}


function injectViscosityGameCSS() {
    if (document.getElementById('viscosity-game-css')) return;
    const link = document.createElement('link');
    link.id = 'viscosity-game-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'viscosity-game.css';
    
    document.head.appendChild(link);
}
window.createViscosityGame = createViscosityGame;