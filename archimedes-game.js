/* =========================================================== */
/*                ARCHIMEDES GAME - HUKUM ARCHIMEDES          */
/*                Untuk Pulau 3: Gua Mengapung Terapung       */
/* =========================================================== */

function createArchimedesGame(container) {
    // Game State
    const gameState = {
        currentQuestion: null,
        userAnswer: null,
        waterDensity: 1000,
        currentObject: null,
        gameCompleted: false,
        objects: [
            { name: "Kayu", density: 700, emoji: "🪵", value: 100 },
            { name: "Es", density: 917, emoji: "🧊", value: 110 },
            { name: "Minyak", density: 800, emoji: "🛢️", value: 120 },
            { name: "Plastik", density: 950, emoji: "🧴", value: 130 },
            { name: "Batu", density: 2500, emoji: "🪨", value: 140 },
            { name: "Besi", density: 7800, emoji: "🔩", value: 150 },
            { name: "Emas", density: 19300, emoji: "🥇", value: 160 },
        ],
        questions: [
            {
                question: "Prediksi apakah benda ini akan TERAPUNG, MELAYANG, atau TENGGELAM dalam air?",
                objectIndex: 0,
                correctAnswer: "terapung",
            },
            {
                question: "Bagaimana perilaku benda ini dalam air? (TERAPUNG/MELAYANG/TENGGELAM)",
                objectIndex: 1,
                correctAnswer: "terapung",
            },
            {
                question: "Prediksi posisi benda ini dalam air!",
                objectIndex: 2,
                correctAnswer: "terapung",
            },
            {
                question: "Apakah benda ini akan tenggelam atau mengapung?",
                objectIndex: 4,
                correctAnswer: "tenggelam",
            },
            {
                question: "Prediksi: TERAPUNG, MELAYANG, atau TENGGELAM?",
                objectIndex: 6,
                correctAnswer: "tenggelam",
            },
        ],
        currentTreasure: {
            emoji: "⚓",
            name: "Jangkar Archimedes",
            value: 100,
        },
    };

    // Inisialisasi game
    gameState.currentQuestion = gameState.questions[Math.floor(Math.random() * gameState.questions.length)];
    gameState.currentObject = gameState.objects[gameState.currentQuestion.objectIndex];

    // Inject CSS khusus untuk game ini
    injectArchimedesGameCSS();

    // Game HTML
    const gameHTML = `
        <div class="archimedes-game-container">
            <!-- Header Game dengan Soal -->
            <div class="game-header">
                <h3>🌊 MISI: Prediksi Terapung/Tenggelam!</h3>
                <div class="question-box">
                    <h4>📝 SOAL:</h4>
                    <p>${gameState.currentQuestion.question}</p>
                    <div class="hint">
                        💡 Gunakan Hukum Archimedes: ρ < ρ_air → TERAPUNG, ρ > ρ_air → TENGGELAM
                    </div>
                </div>
            </div>

            <div class="game-content">
                <!-- Kolom Kiri: Simulasi Air & Input Prediksi -->
                <div class="prediction-column">
                    <!-- Input Prediksi Player -->
                    <div class="answer-input">
                        <h4>🧮 PILIH PREDIKSIMU:</h4>
                        <div class="prediction-buttons">
                            <button class="prediction-btn" data-answer="terapung">
                                <span class="btn-emoji">⬆️</span>
                                <span class="btn-text">TERAPUNG</span>
                            </button>
                            <button class="prediction-btn" data-answer="melayang">
                                <span class="btn-emoji">➡️</span>
                                <span class="btn-text">MELAYANG</span>
                            </button>
                            <button class="prediction-btn" data-answer="tenggelam">
                                <span class="btn-emoji">⬇️</span>
                                <span class="btn-text">TENGGELAM</span>
                            </button>
                        </div>
                        <button class="btn treasure-btn" id="submitPredictionBtn">
                            <span class="btn-icon">✅</span>
                            <span class="btn-text">Submit Prediksi</span>
                        </button>
                    </div>

                    <!-- Simulasi Tangki Air -->
                    <div class="water-tank-simulation">
                        <div class="water-tank">
                            <div class="water-surface">
                                <div class="surface-label">Permukaan Air</div>
                            </div>
                            <div class="water-body">
                                <div class="water-fill"></div>
                                <div class="object-in-water" id="objectInWater">${gameState.currentObject.emoji}</div>
                            </div>
                            <div class="tank-bottom">
                                <div class="density-info">
                                    Massa Jenis Air: ${gameState.waterDensity} kg/m³
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Kontrol Test -->
                    <div class="experiment-controls">
                        <button class="btn treasure-btn" id="testInWaterBtn" disabled>
                            <span class="btn-icon">🧪</span>
                            <span class="btn-text">Test dalam Air</span>
                        </button>
                        
                        <!-- Tombol Kembali ke Peta -->
                        <button class="btn back-to-map-btn" id="backToGameMapBtn">
                            <span class="btn-icon">🗺️</span>
                            <span class="btn-text">Kembali ke Peta</span>
                        </button>
                    </div>

                    <!-- Feedback & Hasil -->
                    <div class="game-feedback" id="gameFeedback">
                        <div class="feedback-message">
                            Pilih prediksi Anda: apakah benda akan TERAPUNG, MELAYANG, atau TENGGELAM?
                        </div>
                    </div>
                </div>

                <!-- Kolom Kanan: Info & Perhitungan -->
                <div class="info-column">
                    <!-- Data Object -->
                    <div class="status-card">
                        <h4>📊 DATA BENDA</h4>
                        <div class="object-display">
                            <div class="object-emoji-large">${gameState.currentObject.emoji}</div>
                            <div class="object-name">${gameState.currentObject.name}</div>
                            <div class="object-density">Massa Jenis: ${gameState.currentObject.density} kg/m³</div>
                        </div>
                        <div class="status-item">
                            <span class="status-label">Massa Jenis Benda:</span>
                            <span class="status-value">${gameState.currentObject.density} kg/m³</span>
                        </div>
                        <div class="status-item">
                            <span class="status-label">Massa Jenis Air:</span>
                            <span class="status-value">${gameState.waterDensity} kg/m³</span>
                        </div>
                        <div class="status-item">
                            <span class="status-label">Perbandingan:</span>
                            <span class="status-value" id="densityComparison">${(gameState.currentObject.density / gameState.waterDensity).toFixed(2)}x</span>
                        </div>
                    </div>

                    <!-- Rumus & Perhitungan -->
                    <div class="formula-card">
                        <h4>🧮 RUMUS ARCHIMEDES</h4>
                        <div class="formula-display">
                            <div class="formula-main">ρ_benda vs ρ_air</div>
                            <div class="formula-details">
                                <div>ρ_benda = ${gameState.currentObject.density} kg/m³</div>
                                <div>ρ_air = ${gameState.waterDensity} kg/m³</div>
                                <div>ρ_benda ${gameState.currentObject.density > gameState.waterDensity ? ">" : "<"} ρ_air</div>
                            </div>
                        </div>
                    </div>

                    <!-- Status Jawaban -->
                    <div class="answer-status">
                        <h4>🎯 STATUS PREDIKSI</h4>
                        <div id="answerStatusDisplay">
                            Belum ada prediksi
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = gameHTML;

    // Event Listeners
    let selectedPrediction = null;

    document.querySelectorAll(".prediction-btn").forEach((btn) => {
        btn.addEventListener("click", selectPrediction);
    });
    
    document.getElementById("submitPredictionBtn").addEventListener("click", submitPrediction);
    document.getElementById("testInWaterBtn").addEventListener("click", testInWater);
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
    function selectPrediction(event) {
        const buttons = document.querySelectorAll(".prediction-btn");
        buttons.forEach((btn) => btn.classList.remove("selected"));
        event.currentTarget.classList.add("selected");
        selectedPrediction = event.currentTarget.dataset.answer;
        
        const answerStatus = document.getElementById("answerStatusDisplay");
        if (answerStatus) {
            answerStatus.innerHTML = `
                <div style="color: #fbbf24; font-weight: bold;">
                    ✅ Prediksi: ${selectedPrediction.toUpperCase()}
                </div>
            `;
        }
    }

    function submitPrediction() {
        const answerStatus = document.getElementById("answerStatusDisplay");
        const testBtn = document.getElementById("testInWaterBtn");
        const feedback = document.getElementById("gameFeedback");

        if (!selectedPrediction) {
            if (feedback) {
                feedback.innerHTML = `
                    <div class="error-message">
                        <div class="error-emoji">❌</div>
                        <h3>Pilih prediksi dulu!</h3>
                        <p>Pilih dulu prediksi: TERAPUNG, MELAYANG, atau TENGGELAM!</p>
                    </div>
                `;
            }
            return;
        }

        gameState.userAnswer = selectedPrediction;

        if (answerStatus) {
            answerStatus.innerHTML = `
                <div style="color: #22c55e; font-weight: bold;">
                    ✅ Prediksi Disimpan: ${selectedPrediction.toUpperCase()}
                </div>
                <div style="color: #d1d5db; font-size: 14px; margin-top: 5px;">
                    Sekarang test benda dalam air!
                </div>
            `;
        }

        if (testBtn) testBtn.disabled = false;
        
        if (feedback) {
            feedback.innerHTML = `
                <div class="success-message">
                    <div class="success-emoji">🎯</div>
                    <h3>Prediksi Disimpan!</h3>
                    <p>Sekarang test benda dalam air untuk melihat hasilnya!</p>
                </div>
            `;
        }
    }

    function testInWater() {
        const objectInWater = document.getElementById("objectInWater");
        const answerStatus = document.getElementById("answerStatusDisplay");
        const feedback = document.getElementById("gameFeedback");
        const testBtn = document.getElementById("testInWaterBtn");
        
        const correctAnswer = gameState.currentQuestion.correctAnswer;
        const isCorrect = selectedPrediction === correctAnswer;
        
        if (objectInWater) {
            objectInWater.style.opacity = "1";

            if (correctAnswer === "terapung") {
                objectInWater.style.animation = "float 3s ease-in-out infinite";
                objectInWater.style.top = "20%";
            } else if (correctAnswer === "melayang") {
                objectInWater.style.animation = "suspend 2s ease-in-out infinite";
                objectInWater.style.top = "50%";
            } else {
                objectInWater.style.animation = "sink 2s ease-in forwards";
                objectInWater.style.top = "80%";
            }
        }

        if (isCorrect) {
            gameState.gameCompleted = true;
            if (testBtn) {
                testBtn.disabled = true;
                testBtn.classList.add("completed");
            }

            if (answerStatus) {
                answerStatus.innerHTML = `
                    <div style="color: #22c55e; font-weight: bold;">
                        ✅ BENAR! Prediksi Tepat
                    </div>
                    <div style="color: #d1d5db; font-size: 14px; margin-top: 5px;">
                        Benda ${correctAnswer.toUpperCase()} dalam air
                    </div>
                `;
            }

            if (feedback) {
                feedback.innerHTML = `
                    <div class="victory-message">
                        <div class="victory-emoji">🎉</div>
                        <h3>PREDIKSI BENAR!</h3>
                        <p>${gameState.currentObject.name} ${correctAnswer.toUpperCase()} karena massa jenisnya ${gameState.currentObject.density} kg/m³ ${correctAnswer === "terapung" ? "<" : ">"} ${gameState.waterDensity} kg/m³</p>
                        <p>${gameState.currentObject.emoji} ${gameState.currentObject.name} senilai ${gameState.currentObject.value} poin!</p>
                        <p><small>🎮 Kembali ke peta untuk lanjut ke pulau berikutnya!</small></p>
                    </div>
                `;
            }

            createBubbleEffect();
            
            const currentIsland = window.currentIslandGame || window.adventureState?.currentIsland || 3;
            const alreadyCompleted = window.islandGameProgress?.[currentIsland]?.completed || false;

            if (!alreadyCompleted && window.completeCurrentIslandGame) {
                window.completeCurrentIslandGame(gameState.currentTreasure.value);
            }
        } else {
            if (answerStatus) {
                answerStatus.innerHTML = `
                    <div style="color: #ef4444; font-weight: bold;">
                        ❌ SALAH! Prediksi Tidak Tepat
                    </div>
                    <div style="color: #d1d5db; font-size: 14px; margin-top: 5px;">
                        Seharusnya: ${correctAnswer.toUpperCase()}
                    </div>
                `;
            }

            if (feedback) {
                feedback.innerHTML = `
                    <div class="error-message">
                        <div class="error-emoji">❌</div>
                        <h3>Prediksi Salah!</h3>
                        <p>${gameState.currentObject.name} ${correctAnswer.toUpperCase()} karena massa jenisnya ${gameState.currentObject.density} kg/m³ ${correctAnswer === "terapung" ? "<" : ">"} ${gameState.waterDensity} kg/m³</p>
                        <p style="margin-top: 10px; color: #fbbf24;">Coba lagi dengan soal yang berbeda!</p>
                    </div>
                `;
            }
            
            setTimeout(() => {
                resetGameWithNewQuestion();
            }, 2000);
        }
    }

    function resetGameWithNewQuestion() {
        let newQuestion;
        do {
            newQuestion = gameState.questions[Math.floor(Math.random() * gameState.questions.length)];
        } while (newQuestion === gameState.currentQuestion);

        gameState.currentQuestion = newQuestion;
        gameState.currentObject = gameState.objects[gameState.currentQuestion.objectIndex];
        gameState.userAnswer = null;
        gameState.gameCompleted = false;
        selectedPrediction = null;
        
        document.querySelectorAll(".prediction-btn").forEach((btn) => btn.classList.remove("selected"));
        
        const submitBtn = document.getElementById("submitPredictionBtn");
        const testBtn = document.getElementById("testInWaterBtn");
        const answerStatus = document.getElementById("answerStatusDisplay");
        const feedback = document.getElementById("gameFeedback");
        const objectInWater = document.getElementById("objectInWater");
        
        if (submitBtn) submitBtn.disabled = false;
        if (testBtn) {
            testBtn.disabled = true;
            testBtn.classList.remove("completed");
        }
        if (answerStatus) answerStatus.innerHTML = "Belum ada prediksi";
        if (feedback) {
            feedback.innerHTML = `
                <div class="feedback-message">
                    Pilih prediksi Anda: apakah benda akan TERAPUNG, MELAYANG, atau TENGGELAM?
                </div>
            `;
        }
        if (objectInWater) {
            objectInWater.innerHTML = gameState.currentObject.emoji;
            objectInWater.style.opacity = "0";
            objectInWater.style.animation = "none";
            objectInWater.style.top = "50%";
        }

        // Update UI dengan data baru
        const objectEmoji = document.querySelector(".object-emoji-large");
        const objectName = document.querySelector(".object-name");
        const objectDensity = document.querySelector(".object-density");
        const questionText = document.querySelector(".question-box p");
        
        if (objectEmoji) objectEmoji.textContent = gameState.currentObject.emoji;
        if (objectName) objectName.textContent = gameState.currentObject.name;
        if (objectDensity) objectDensity.textContent = `Massa Jenis: ${gameState.currentObject.density} kg/m³`;
        if (questionText) questionText.textContent = gameState.currentQuestion.question;
        
        // Update formula details
        const formulaDetails = document.querySelector(".formula-details");
        if (formulaDetails) {
            formulaDetails.innerHTML = `
                <div>ρ_benda = ${gameState.currentObject.density} kg/m³</div>
                <div>ρ_air = ${gameState.waterDensity} kg/m³</div>
                <div>ρ_benda ${gameState.currentObject.density > gameState.waterDensity ? ">" : "<"} ρ_air</div>
            `;
        }
        
        // Update density comparison
        const densityComparison = document.getElementById("densityComparison");
        if (densityComparison) {
            densityComparison.textContent = `${(gameState.currentObject.density / gameState.waterDensity).toFixed(2)}x`;
        }
    }

    function createBubbleEffect() {
        const waterTank = document.querySelector(".water-tank");
        if (!waterTank) return;

        const bubbleCount = 8;

        for (let i = 0; i < bubbleCount; i++) {
            setTimeout(() => {
                const bubble = document.createElement("div");
                bubble.className = "bubble";
                bubble.style.cssText = `
                    position: absolute;
                    bottom: 60px;
                    left: ${20 + Math.random() * 60}%;
                    width: ${8 + Math.random() * 12}px;
                    height: ${8 + Math.random() * 12}px;
                    background: rgba(255, 255, 255, 0.6);
                    border-radius: 50%;
                    animation: bubbleRise ${1 + Math.random() * 2}s ease-in forwards;
                    z-index: 4;
                `;
                waterTank.appendChild(bubble);

                setTimeout(() => {
                    if (bubble.parentNode) {
                        bubble.parentNode.removeChild(bubble);
                    }
                }, 3000);
            }, i * 200);
        }
    }
}

function injectArchimedesGameCSS()  {
    if (document.getElementById('archimedes-game-css')) return;
    const link = document.createElement('link');
    link.id = 'archimedes-game-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'archimedes-game.css';
    
    document.head.appendChild(link);
}

window.createArchimedesGame = createArchimedesGame;