function createPascalLiftGame(container) {
    const gameState = {
        currentQuestion: null,
        userAnswer: null,
        smallPistonArea: 0.01,
        largePistonArea: 0.1,
        inputForce: 100,
        targetForce: 0,
        treasureHeight: 0,
        maxHeight: 120,
        gameCompleted: false,
        currentTreasure: null,
        treasures: [
            { emoji: "💎", name: "Permata Pascal", value: 100 },
            { emoji: "⚓", name: "Jangkar Emas", value: 120 },
            { emoji: "🔱", name: "Trisula Legenda", value: 130 },
            { emoji: "🏆", name: "Piala Hidrolik", value: 140 },
            { emoji: "💍", name: "Cincin Ajaib", value: 110 },
        ],
        questions: [
            {
                question: "Kru kapal memberikan gaya 80 N pada piston kecil (A₁=0.01 m²). Piston besar memiliki area 0.15 m². Berapa gaya output (F₂) yang dihasilkan?",
                inputForce: 80,
                largePistonArea: 0.15,
                correctAnswer: 1200,
            },
            {
                question: "Dengan gaya input 120 N pada piston kecil (0.01 m²) dan piston besar 0.08 m², hitung gaya output sistem hidrolik!",
                inputForce: 120,
                largePistonArea: 0.08,
                correctAnswer: 960,
            },
            {
                question: "Sistem dongkrak kapal: F₁=150 N, A₁=0.01 m², A₂=0.12 m². Tentukan F₂!",
                inputForce: 150,
                largePistonArea: 0.12,
                correctAnswer: 1800,
            },
            {
                question: "Untuk mengangkat peti harta, dibutuhkan gaya 2000 N. Jika A₁=0.01 m² dan A₂=0.2 m², berapa F₁ yang diperlukan?",
                inputForce: 100,
                largePistonArea: 0.2,
                correctAnswer: 2000,
                reverse: true,
            },
            {
                question: "Dengan F₁=90 N dan A₁=0.01 m², sistem menghasilkan F₂=1350 N. Berapa A₂ piston besar?",
                inputForce: 90,
                largePistonArea: 0.15,
                correctAnswer: 1350,
                findArea: true,
            },
        ],
    };

    gameState.currentQuestion = gameState.questions[Math.floor(Math.random() * gameState.questions.length)];
    gameState.currentTreasure = gameState.treasures[Math.floor(Math.random() * gameState.treasures.length)];
    gameState.inputForce = gameState.currentQuestion.inputForce;
    gameState.largePistonArea = gameState.currentQuestion.largePistonArea;

    injectPascalGameCSS();

    const gameHTML = `
        <div class="pascal-game-container">
            <div class="game-header">
                <h3>⚓ MISI: Hitung & Angkat Harta Karun!</h3>
                <div class="question-box">
                    <h4>📝 SOAL:</h4>
                    <p>${gameState.currentQuestion.question}</p>
                    <div class="hint">
                        💡 Gunakan rumus: F₂ = F₁ × (A₂/A₁)
                    </div>
                </div>
            </div>

            <div class="game-content">
                <div class="hydraulic-column">
                    <div class="answer-input">
                        <h4>🧮 INPUT JAWABANMU:</h4>
                        <div class="input-group">
                            <span>F₂ =</span>
                            <input type="number" id="userAnswerInput" placeholder="Masukkan gaya output (N)">
                            <span>N</span>
                        </div>
                        <button class="btn treasure-btn" id="submitAnswerBtn">
                            <span class="btn-icon">✅</span>
                            <span class="btn-text">Submit Jawaban & Coba Angkat</span>
                        </button>
                    </div>

                    <div class="hydraulic-system">
                        <div class="piston-container small-piston">
                            <div class="piston-label">Piston Kecil</div>
                            <div class="piston-cylinder">
                                <div class="fluid" id="smallPistonFluid"></div>
                                <div class="piston-plate small-plate" id="smallPistonPlate">
                                    <div class="force-arrow down-arrow">↓ ${gameState.inputForce} N</div>
                                </div>
                            </div>
                            <div class="piston-info">
                                A₁ = 0.01 m²<br>
                                F₁ = ${gameState.inputForce} N
                            </div>
                        </div>

                        <div class="hydraulic-pipe">
                            <div class="fluid-flow" id="pipeFluidFlow"></div>
                        </div>

                        <div class="piston-container large-piston">
                            <div class="piston-label">Piston Besar</div>
                            <div class="piston-cylinder">
                                <div class="fluid" id="largePistonFluid"></div>
                                <div class="piston-plate large-plate" id="largePistonPlate">
                                    <div class="treasure-on-piston" id="treasureEmoji">${gameState.currentTreasure.emoji}</div>
                                    <div class="force-arrow up-arrow" id="outputArrow">↑ ? N</div>
                                </div>
                            </div>
                            <div class="piston-info">
                                A₂ = ${gameState.largePistonArea} m²<br>
                                F₂ = <span id="currentOutputForce"></span>
                            </div>
                        </div>
                    </div>

                    <div class="hydraulic-controls">
                        <button class="btn treasure-btn" id="liftTreasureBtn" disabled>
                            <span class="btn-icon">🔼</span>
                            <span class="btn-text">Angkat Harta!</span>
                        </button>
                        
                        <button class="btn back-to-map-btn" id="backToGameMapBtn">
                            <span class="btn-icon">🗺️</span>
                            <span class="btn-text">Kembali ke Peta</span>
                        </button>
                    </div>

                    <div class="game-feedback" id="gameFeedback">
                        <div class="feedback-message">
                            Hitung gaya output (F₂) menggunakan rumus di atas, lalu input jawabanmu!
                        </div>
                    </div>
                </div>

                <div class="info-column">
                    <div class="status-card">
                        <h4>📊 DATA SISTEM</h4>
                        <div class="status-item">
                            <span class="status-label">Gaya Input (F₁):</span>
                            <span class="status-value">${gameState.inputForce} N</span>
                        </div>
                        <div class="status-item">
                            <span class="status-label">Area Piston Kecil (A₁):</span>
                            <span class="status-value">0.01 m²</span>
                        </div>
                        <div class="status-item">
                            <span class="status-label">Area Piston Besar (A₂):</span>
                            <span class="status-value">${gameState.largePistonArea} m²</span>
                        </div>
                        <div class="status-item">
                            <span class="status-label">Rasio Area:</span>
                            <span class="status-value" id="areaRatioDisplay">${(gameState.largePistonArea / 0.01).toFixed(1)}x</span>
                        </div>
                    </div>

                    <div class="formula-card">
                        <h4>🧮 RUMUS HUKUM PASCAL</h4>
                        <div class="formula-display">
                            <div class="formula-main">F₂ = F₁ × (A₂/A₁)</div>
                            <div class="formula-details">
                                <div>F₁ = ${gameState.inputForce} N</div>
                                <div>A₁ = 0.01 m²</div>
                                <div>A₂ = ${gameState.largePistonArea} m²</div>
                                <div>A₂/A₁ = ${(gameState.largePistonArea / 0.01).toFixed(1)}</div>
                            </div>
                            <div class="calculation">
                                F₂ = ${gameState.inputForce} × ${(gameState.largePistonArea / 0.01).toFixed(1)}
                            </div>
                        </div>
                    </div>

                    <div class="answer-status">
                        <h4>🎯 STATUS JAWABAN</h4>
                        <div id="answerStatusDisplay">
                            Belum ada jawaban
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = gameHTML;

    document.getElementById("submitAnswerBtn").addEventListener("click", submitAnswer);
    document.getElementById("liftTreasureBtn").addEventListener("click", liftTreasure);
    document.getElementById("backToGameMapBtn").addEventListener("click", handleBackToMap);

    function submitAnswer() {
        const userAnswer = parseInt(document.getElementById("userAnswerInput").value);
        const answerStatus = document.getElementById("answerStatusDisplay");
        const liftBtn = document.getElementById("liftTreasureBtn");
        const feedback = document.getElementById("gameFeedback");

        if (!userAnswer || isNaN(userAnswer)) {
            feedback.innerHTML = `
                <div class="error-message">
                    <div class="error-emoji">❌</div>
                    <h3>Masukkan jawaban dulu!</h3>
                    <p>Isi dulu gaya output (F₂) berdasarkan perhitunganmu!</p>
                </div>
            `;
            return;
        }

        gameState.userAnswer = userAnswer;
        gameState.targetForce = userAnswer;

        const correctAnswer = gameState.currentQuestion.correctAnswer;
        const isCorrect = userAnswer === correctAnswer;

        if (isCorrect) {
            answerStatus.innerHTML = `
                <div style="color: #22c55e; font-weight: bold;">
                    ✅ BENAR! F₂ = ${correctAnswer} N
                </div>
                <div style="color: #d1d5db; font-size: 14px; margin-top: 5px;">
                    Coba angkat harta karun nya!
                </div>
            `;
            liftBtn.disabled = false;
            feedback.innerHTML = `
                <div class="success-message">
                    <div class="success-emoji">🎯 Jawaban Benar!</div>
            `;
            document.getElementById("outputArrow").textContent = `↑ ${correctAnswer} N`;
            document.getElementById("currentOutputForce").textContent = correctAnswer;
        } else {
            answerStatus.innerHTML = `
                <div style="color: #ef4444; font-weight: bold;">
                    ❌ SALAH! hitung lagi
                </div>
            `;
            liftBtn.disabled = true;
            feedback.innerHTML = `
                <div class="error-message">
                    <div class="error-emoji">❌ Jawaban Salah!</div>
                </div>
            `;
        }
    }

    function liftTreasure() {
        const feedback = document.getElementById("gameFeedback");
        const liftBtn = document.getElementById("liftTreasureBtn");

        if (gameState.userAnswer === gameState.currentQuestion.correctAnswer && !gameState.gameCompleted) {
            gameState.gameCompleted = true;
            if (liftBtn) {
                liftBtn.disabled = true;
                liftBtn.classList.add("completed");
            }
            
            const smallPlate = document.getElementById("smallPistonPlate");
            const smallFluid = document.getElementById("smallPistonFluid");
            const largePlate = document.getElementById("largePistonPlate");
            const largeFluid = document.getElementById("largePistonFluid");
            const treasureEmoji = document.getElementById("treasureEmoji");
            const pipeFlow = document.getElementById("pipeFluidFlow");

            smallPlate.classList.add("descending");
            smallFluid.classList.add("draining");
            largePlate.classList.add("ascending");
            largeFluid.classList.add("rising");
            treasureEmoji.classList.add("lifting");
            pipeFlow.classList.add("active");

            feedback.innerHTML = `
                <div class="success-message">
                    <div class="success-emoji">🔧 Proses Pengangkatan...</div>
                </div>
            `;

            setTimeout(() => {
                gameState.gameCompleted = true;

                const currentIsland = window.currentIslandGame || window.adventureState?.currentIsland || 2;
                const alreadyCompleted = window.islandGameProgress?.[currentIsland]?.completed || false;

                if (!alreadyCompleted && window.completeCurrentIslandGame) {
                    window.completeCurrentIslandGame(gameState.currentTreasure.value);
                }

                feedback.innerHTML = `
                    <div class="victory-message">
                        <div class="victory-emoji">🎉 HARTA KARUN TERANGKAT!</div>
                    </div>
                `;

                createConfettiEffect();
                
                if (liftBtn) {
                    liftBtn.disabled = true;
                    liftBtn.classList.add("completed");
                    liftBtn.innerHTML = `
                        <span class="btn-icon">✅</span>
                        <span class="btn-text">Selesai!</span>
                    `;
                }
            }, 2000);
        }
    }

    function handleBackToMap() {
        if (window.fromPuzzleChamber) {
            if (window.closeMateriPopup) {
                window.closeMateriPopup();
            }
            
            setTimeout(() => {
                window.fromPuzzleChamber = false;
                
                if (window.showPuzzleMenu && typeof window.showPuzzleMenu === 'function') {
                    window.showPuzzleMenu();
                }
            }, 200);
            
            return;
        }
        
        if (window.closeMateriPopup) {
            window.closeMateriPopup();
        }
    }

    function createConfettiEffect() {
        const hydraulicSystem = document.querySelector(".hydraulic-system");
        if (!hydraulicSystem) return;

        const confettiCount = 15;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement("div");
                confetti.className = "confetti";
                confetti.style.cssText = `
                    position: absolute;
                    top: ${100 + Math.random() * 100}px;
                    left: ${Math.random() * 100}%;
                    font-size: 16px;
                    animation: pascalConfettiFall ${1 + Math.random() * 2}s ease-in forwards;
                    z-index: 100;
                `;
                confetti.textContent = ["💎", "⚓", "✨", "⭐"][Math.floor(Math.random() * 4)];
                hydraulicSystem.appendChild(confetti);

                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 3000);
            }, i * 150);
        }
    }
}

function injectPascalGameCSS() {
    if (document.getElementById('pascal-game-css')) return;  
    const link = document.createElement('link');
    link.id = 'pascal-game-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'pascal-game.css';
    
    document.head.appendChild(link);
}

window.createPascalLiftGame = createPascalLiftGame;