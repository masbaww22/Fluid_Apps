function createApplicationQuizGame(container) {
    // Game State
    const gameState = {
        currentQuestion: 0,
        score: 0,
        selectedAnswer: null,
        showCalculator: false,
        hintUsed: false,
        hintsRemaining: 3,
        questionsAnswered: 0,
        gameCompleted: false,
        questions: [
            {
                id: 1,
                topic: "Hukum Archimedes",
                emoji: "🚢",
                question: "Kapal kita membawa 12.000 kg harta karun. Berapa volume minimal lambung kapal yang harus tercelup di air laut (ρ = 1025 kg/m³) agar kapal tidak tenggelam?",
                options: [
                    { id: "A", text: "8.5 m³", value: 8.5 },
                    { id: "B", text: "10.2 m³", value: 10.2 },
                    { id: "C", text: "11.7 m³", value: 11.7 },
                    { id: "D", text: "13.5 m³", value: 13.5 },
                ],
                correctAnswer: "C",
                formula: "V = m / ρ",
                calculator: {
                    inputs: [
                        { id: "mass", label: "Massa (m)", value: 12000, unit: "kg" },
                        { id: "density", label: "Massa Jenis (ρ)", value: 1025, unit: "kg/m³" },
                    ],
                    calculate: (inputs) => inputs.mass / inputs.density,
                    resultUnit: "m³",
                },
            },
            {
                id: 2,
                topic: "Hukum Pascal",
                emoji: "⚓",
                question: "Kita perlu mengangkat peti harta 6000 N dari dasar laut. Jika piston kecil memiliki diameter 10 cm dan piston besar 50 cm, berapa gaya minimal yang harus diberikan kru pada piston kecil?",
                options: [
                    { id: "A", text: "120 N", value: 120 },
                    { id: "B", text: "240 N", value: 240 },
                    { id: "C", text: "360 N", value: 360 },
                    { id: "D", text: "480 N", value: 480 },
                ],
                correctAnswer: "B",
                formula: "F₁ = F₂ × (A₁/A₂)",
                calculator: {
                    inputs: [
                        { id: "force2", label: "Gaya Output (F₂)", value: 6000, unit: "N" },
                        { id: "diameter1", label: "Diameter Piston Kecil", value: 0.1, unit: "m" },
                        { id: "diameter2", label: "Diameter Piston Besar", value: 0.5, unit: "m" },
                    ],
                    calculate: (inputs) => {
                        const area1 = Math.PI * Math.pow(inputs.diameter1 / 2, 2);
                        const area2 = Math.PI * Math.pow(inputs.diameter2 / 2, 2);
                        return inputs.force2 * (area1 / area2);
                    },
                    resultUnit: "N",
                },
            },
            {
                id: 3,
                topic: "Tekanan Hidrostatis",
                emoji: "🤿",
                question: "Penyelam kita akan mengambil harta di kedalaman 15 meter. Berapa tekanan total yang dialami penyelam? (Tekanan atmosfer = 101325 Pa, ρ air laut = 1025 kg/m³)",
                options: [
                    { id: "A", text: "220,000 Pa", value: 220000 },
                    { id: "B", text: "251,000 Pa", value: 251000 },
                    { id: "C", text: "275,000 Pa", value: 275000 },
                    { id: "D", text: "298,000 Pa", value: 298000 },
                ],
                correctAnswer: "B",
                formula: "P_total = P_atmosfer + ρ × g × h",
                calculator: {
                    inputs: [
                        { id: "patm", label: "Tekanan Atmosfer", value: 101325, unit: "Pa" },
                        { id: "density", label: "Massa Jenis Air Laut (ρ)", value: 1025, unit: "kg/m³" },
                        { id: "depth", label: "Kedalaman (h)", value: 15, unit: "m" },
                    ],
                    calculate: (inputs) => inputs.patm + inputs.density * 9.8 * inputs.depth,
                    resultUnit: "Pa",
                },
            },
            {
                id: 4,
                topic: "Viskositas",
                emoji: "🛢️",
                question: "Mesin kapal berputar 4000 RPM dengan clearance bearing 0.8 mm. Jika tegangan geser maksimal 500 Pa, viskositas pelumas apa yang tepat? (dv = 2 m/s)",
                options: [
                    { id: "A", text: "0.05 Pa·s (oli tipis)", value: 0.05 },
                    { id: "B", text: "0.20 Pa·s (oli medium)", value: 0.2 },
                    { id: "C", text: "0.35 Pa·s (oli tebal)", value: 0.35 },
                    { id: "D", text: "0.80 Pa·s (madu)", value: 0.8 },
                ],
                correctAnswer: "B",
                formula: "μ = τ / (dv/dy)",
                calculator: {
                    inputs: [
                        { id: "tau", label: "Tegangan Geser (τ)", value: 500, unit: "Pa" },
                        { id: "dv", label: "Perbedaan Kecepatan (dv)", value: 2, unit: "m/s" },
                        { id: "dy", label: "Clearance (dy)", value: 0.0008, unit: "m" },
                    ],
                    calculate: (inputs) => inputs.tau / (inputs.dv / inputs.dy),
                    resultUnit: "Pa·s",
                },
            },
            {
                id: 5,
                topic: "Tegangan Permukaan",
                emoji: "💧",
                question: "Serangga air dengan berat 0.001 N bisa berjalan di air. Jika panjang kaki kontak 2 cm, berapa tegangan permukaan minimum air yang diperlukan?",
                options: [
                    { id: "A", text: "0.025 N/m", value: 0.025 },
                    { id: "B", text: "0.050 N/m", value: 0.05 },
                    { id: "C", text: "0.075 N/m", value: 0.075 },
                    { id: "D", text: "0.100 N/m", value: 0.1 },
                ],
                correctAnswer: "A",
                formula: "γ = F / L",
                calculator: {
                    inputs: [
                        { id: "force", label: "Gaya/ Berat (F)", value: 0.001, unit: "N" },
                        { id: "length", label: "Panjang Kontak Total (L)", value: 0.04, unit: "m" },
                    ],
                    calculate: (inputs) => inputs.force / inputs.length,
                    resultUnit: "N/m",
                },
            },
        ],
    };

    // Inject CSS khusus untuk game ini
    injectAplikasiQuizGameCSS();

    // Initialize game
    initGame();

    function initGame() {
        renderGame();
        showQuestion(0);
    }

    function renderGame() {
        container.innerHTML = `
            <div class="application-quiz-game-pulau6">
                <div class="quiz-header-pulau6">
                    <h1 class="quiz-title-pulau6">🏴‍☠️ Ujian Akhir Bajak Laut</h1>
                    <div class="quiz-subtitle-pulau6">Integrasi Semua Ilmu Fluida Statis</div>
                    
                    <div class="quiz-progress-pulau6">
                        <span>Soal: <span id="currentQuestionNum">1</span>/5</span>
                        <div class="progress-bar-pulau6">
                            <div class="progress-fill-pulau6" id="progressFill" style="width: 0%"></div>
                        </div>
                        <div class="quiz-score-pulau6">
                            Skor: <span id="currentScore">0</span>
                            <div class="hint-counter" id="hintCounter">🔧 ${gameState.hintsRemaining}/3</div>
                        </div>
                    </div>
                </div>

                <div class="question-container-pulau6" id="questionContainer">
                    <!-- Question content will be rendered here -->
                </div>

                <div class="quiz-actions-pulau6">
                    <button class="btn-hint-pulau6" id="hintBtn" ${gameState.hintsRemaining === 0 ? "disabled" : ""}>
                        🔧 Kalkulator Bantuan <span id="hintRemainingText">(${gameState.hintsRemaining}x)</span>
                    </button>
                    <button class="btn-submit-pulau6" id="submitBtn" disabled>✅ Submit Jawaban</button>
                </div>
            </div>
        `;

        // Attach event listeners
        const hintBtn = document.getElementById("hintBtn");
        const submitBtn = document.getElementById("submitBtn");
        const questionContainer = document.getElementById("questionContainer");

        if (hintBtn) hintBtn.addEventListener("click", showCalculator);
        if (submitBtn) submitBtn.addEventListener("click", submitAnswer);
        if (questionContainer) {
            questionContainer.addEventListener("click", function (e) {
                const answerOption = e.target.closest(".answer-option-pulau6");
                if (answerOption) {
                    const optionId = answerOption.id.replace("option-", "");
                    selectAnswer(optionId);
                }
            });
        }

        showQuestion(0);
    }

    function showQuestion(questionIndex) {
        const question = gameState.questions[questionIndex];
        if (!question) {
            showFinalResults();
            return;
        }

        gameState.currentQuestion = questionIndex;
        gameState.selectedAnswer = null;
        gameState.showCalculator = false;

        const questionContainer = document.getElementById("questionContainer");
        questionContainer.innerHTML = `
            <div class="question-header-pulau6">
                <div class="question-number-pulau6">Soal ${questionIndex + 1}</div>
                <div class="question-topic-pulau6">${question.emoji} ${question.topic}</div>
            </div>
            
            <div class="question-text-pulau6">${question.question}</div>

            ${gameState.showCalculator ? createCalculatorHTML(question) : ""}

            <div class="answer-options-pulau6">
                ${question.options.map(option => `
                    <div class="answer-option-pulau6" id="option-${option.id}">
                        <div class="option-indicator-pulau6">${option.id}</div>
                        <div class="option-text-pulau6">${option.text}</div>
                    </div>
                `).join("")}
            </div>

            <div id="feedbackArea"></div>
        `;

        updateProgress();
        updateSubmitButton();
        updateHintCounter();
    }

    function createCalculatorHTML(question) {
        return `
            <div class="calculator-popup-pulau6">
                <div class="calculator-header-pulau6">
                    <h4>🧮 Kalkulator ${question.topic}</h4>
                    <div class="calculator-formula-pulau6">${question.formula}</div>
                </div>
                
                <div class="calculator-inputs-pulau6">
                    ${question.calculator.inputs.map(input => `
                        <div class="input-group-pulau6">
                            <label>${input.label}:</label>
                            <input type="number" id="calc-${input.id}" value="${input.value}" step="any">
                            <span class="input-unit-pulau6">${input.unit}</span>
                        </div>
                    `).join("")}
                </div>

                <div class="calculator-actions-pulau6">
                    <button class="btn-calculate-pulau6" id="calculateBtn">Hitung</button>
                    <button class="btn-close-calc-pulau6" id="closeCalcBtn">Tutup</button>
                </div>

                <div class="calculator-result-pulau6" id="calculatorResult">
                    Hasil akan muncul di sini setelah dihitung
                </div>

                <div class="calculator-warning-pulau6">
                    ⚠️ Penggunaan kalkulator akan mengurangi 10 poin dari score akhir!
                </div>
            </div>
        `;
    }

    function showCalculator() {
        if (gameState.hintsRemaining === 0) {
            alert("Kalkulator bantuan sudah habis digunakan!");
            return;
        }

        if (!gameState.hintUsed) {
            gameState.score = Math.max(0, gameState.score - 10);
            gameState.hintUsed = true;
            updateProgress();
        }

        gameState.hintsRemaining--;
        gameState.showCalculator = true;

        const question = gameState.questions[gameState.currentQuestion];
        const questionContainer = document.getElementById("questionContainer");
        const calculatorHTML = createCalculatorHTML(question);
        const questionText = questionContainer.querySelector(".question-text-pulau6");
        questionText.insertAdjacentHTML("afterend", calculatorHTML);
        
        const calculateBtn = document.getElementById("calculateBtn");
        const closeCalcBtn = document.getElementById("closeCalcBtn");

        if (calculateBtn) calculateBtn.addEventListener("click", calculateResult);
        if (closeCalcBtn) closeCalcBtn.addEventListener("click", () => {
            gameState.showCalculator = false;
            showQuestion(gameState.currentQuestion);
        });

        updateHintCounter();
        if (gameState.hintsRemaining === 0) {
            const hintBtn = document.getElementById("hintBtn");
            if (hintBtn) {
                hintBtn.disabled = true;
                hintBtn.style.background = "#64748b";
            }
        }
    }

    function calculateResult() {
        const question = gameState.questions[gameState.currentQuestion];
        const inputs = {};
        question.calculator.inputs.forEach((input) => {
            const inputElement = document.getElementById(`calc-${input.id}`);
            if (inputElement) {
                inputs[input.id] = parseFloat(inputElement.value) || 0;
            }
        });
        
        const result = question.calculator.calculate(inputs);
        const resultElement = document.getElementById("calculatorResult");

        if (resultElement) {
            resultElement.innerHTML = `
                <div class="result-success-pulau6">
                    <strong>Hasil Perhitungan:</strong>
                    <div class="result-value-pulau6">${result.toFixed(4)} ${question.calculator.resultUnit}</div>
                    <div class="result-detail-pulau6">
                        ${question.formula}<br>
                        <small>Nilai dibulatkan menjadi: <strong>${result.toFixed(2)} ${question.calculator.resultUnit}</strong></small>
                    </div>
                </div>
            `;
        }
    }

    function selectAnswer(answerId) {
        gameState.selectedAnswer = answerId;
        document.querySelectorAll(".answer-option-pulau6").forEach((option) => {
            option.classList.remove("selected");
        });
        
        const selectedOption = document.getElementById(`option-${answerId}`);
        if (selectedOption) selectedOption.classList.add("selected");

        updateSubmitButton();
    }

    function updateSubmitButton() {
        const submitBtn = document.getElementById("submitBtn");
        if (submitBtn) submitBtn.disabled = !gameState.selectedAnswer;
    }

    function updateHintCounter() {
        const hintCounter = document.getElementById("hintCounter");
        const hintRemainingText = document.getElementById("hintRemainingText");
        const hintBtn = document.getElementById("hintBtn");

        if (hintCounter) hintCounter.textContent = `🔧 ${gameState.hintsRemaining}/3`;
        if (hintRemainingText) hintRemainingText.textContent = `(${gameState.hintsRemaining}x)`;
        
        if (hintBtn) {
            if (gameState.hintsRemaining === 0) {
                hintBtn.disabled = true;
                hintBtn.style.background = "#64748b";
                hintBtn.innerHTML = "🔧 Kalkulator Bantuan <span>(0x)</span>";
            } else if (gameState.hintUsed) {
                hintBtn.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
            }
        }
    }

    function submitAnswer() {
        if (!gameState.selectedAnswer) return;

        const question = gameState.questions[gameState.currentQuestion];
        const isCorrect = gameState.selectedAnswer === question.correctAnswer;
        
        if (isCorrect && !gameState.hintUsed) {
            gameState.score += 20;
        }

        gameState.questionsAnswered++;
        const feedbackArea = document.getElementById("feedbackArea");
        
        if (feedbackArea) {
            let feedbackMessage = "";
            let feedbackClass = "";

            if (isCorrect) {
                if (gameState.hintUsed) {
                    feedbackMessage = "✅ BENAR! +10 poin (menggunakan kalkulator -10 poin)";
                } else {
                    feedbackMessage = "✅ BENAR! +20 poin!";
                }
                feedbackClass = "feedback-correct-pulau6";
            } else {
                feedbackMessage = "❌ SALAH! Pelajari perhitungannya dan coba lagi.";
                feedbackClass = "feedback-incorrect-pulau6";
            }

            feedbackArea.innerHTML = `
                <div class="feedback-message-pulau6 ${feedbackClass}">
                    ${feedbackMessage}
                </div>
                <div style="text-align: center; margin-top: 20px;">
                    <button class="btn-next-pulau6" id="manualNextBtn" style="padding: 12px 24px; border: none; border-radius: 8px; color: white; font-weight: bold; cursor: pointer; font-size: 16px;">
                        ⏭️ Lanjut ke Soal Berikutnya
                    </button>
                </div>
            `;
            
            const manualNextBtn = document.getElementById("manualNextBtn");
            if (manualNextBtn) manualNextBtn.addEventListener("click", nextQuestion);
        }

        question.options.forEach((option) => {
            const optionElement = document.getElementById(`option-${option.id}`);
            if (optionElement) {
                if (option.id === question.correctAnswer) {
                    optionElement.classList.add("correct-answer-pulau6");
                } else if (option.id === gameState.selectedAnswer && !isCorrect) {
                    optionElement.classList.add("incorrect-answer-pulau6");
                }
            }
        });

        const submitBtn = document.getElementById("submitBtn");
        const hintBtn = document.getElementById("hintBtn");

        if (submitBtn && hintBtn) {
            submitBtn.style.display = "none";
            hintBtn.style.display = "none";
        }

        updateProgress();

        if (gameState.currentQuestion === gameState.questions.length - 1) {
            gameState.gameCompleted = true;
        }
    }

    function nextQuestion() {
        const nextIndex = gameState.currentQuestion + 1;
        gameState.hintUsed = false;
        
        const submitBtn = document.getElementById("submitBtn");
        const hintBtn = document.getElementById("hintBtn");

        if (submitBtn && hintBtn) {
            submitBtn.style.display = "block";
            hintBtn.style.display = "block";
            submitBtn.disabled = true;
        }

        if (nextIndex < gameState.questions.length) {
            showQuestion(nextIndex);
        } else {
            showFinalResults();
        }
    }

    function updateProgress() {
        const progressFill = document.getElementById("progressFill");
        const currentQuestionNum = document.getElementById("currentQuestionNum");
        const currentScore = document.getElementById("currentScore");

        if (progressFill) {
            const progress = ((gameState.currentQuestion + 1) / gameState.questions.length) * 100;
            progressFill.style.width = `${progress}%`;
        }

        if (currentQuestionNum) currentQuestionNum.textContent = gameState.currentQuestion + 1;
        if (currentScore) currentScore.textContent = gameState.score;
    }

    function showFinalResults() {
        const finalScore = gameState.score;
        let grade = "";
        let message = "";
        let emoji = "";

        if (finalScore >= 80) {
            grade = "KAPTEN LEGENDARIS";
            message = "Luar biasa! Kamu menguasai semua konsep fluida statis!";
            emoji = "🏆";
        } else if (finalScore >= 60) {
            grade = "BAJAK LAUT HEBAT";
            message = "Bagus! Hampir semua soal terjawab dengan benar.";
            emoji = "💎";
        } else if (finalScore >= 40) {
            grade = "PELAUT BERBAKAT";
            message = "Cukup baik, tapi masih perlu belajar lagi.";
            emoji = "⚓";
        } else {
            grade = "KELASI PEMULA";
            message = "Perlu belajar lebih giat lagi!";
            emoji = "🌊";
        }

        const questionContainer = document.getElementById("questionContainer");
        questionContainer.innerHTML = `
            <div class="final-results-pulau6">
                <h2>${emoji} UJIAN SELESAI! ${emoji}</h2>
                <div class="final-score-pulau6">${finalScore}</div>
                <div class="grade-message-pulau6">${grade}</div>
                <p>${message}</p>
                
                <div class="score-breakdown-pulau6">
                    <div class="topic-score-pulau6">
                        <div class="topic-name-pulau6">Soal Dijawab</div>
                        <div class="topic-value-pulau6">${gameState.questionsAnswered}/5</div>
                    </div>
                    <div class="topic-score-pulau6">
                        <div class="topic-name-pulau6">Kalkulator Digunakan</div>
                        <div class="topic-value-pulau6">${3 - gameState.hintsRemaining}/3</div>
                    </div>
                    <div class="topic-score-pulau6">
                        <div class="topic-name-pulau6">Nilai Akhir</div>
                        <div class="topic-value-pulau6">${finalScore}%</div>
                    </div>
                </div>

                <button class="btn-next-pulau6" onclick="quizCloseGame()" style="margin-top: 20px; padding: 12px 24px; border: none; border-radius: 8px; color: white; font-weight: bold; cursor: pointer;">
                    🗺️ Kembali ke Peta
                </button>
            </div>
        `;

        const quizActions = container.querySelector(".quiz-actions-pulau6");
        if (quizActions) quizActions.style.display = "none";

        if (finalScore >= 60) createConfetti();

        gameState.gameCompleted = true;
        completeIslandGame();

        // Attach close function to window
        window.quizCloseGame = closeGame;
    }

    function completeIslandGame() {
        const currentIsland = 6;
        const treasureValue = Math.max(40, gameState.score);

        if (window.completeCurrentIslandGame) {
            window.completeCurrentIslandGame(treasureValue);
        } else {
            console.log(`Game Pulau 6 selesai dengan score: ${treasureValue}`);
        }
    }

    function closeGame() {
        if (window.closeMateriPopup) window.closeMateriPopup();
        if (!gameState.gameCompleted && gameState.score >= 40) {
            completeIslandGame();
        }
    }

    function createConfetti() {
        const confettiCount = 50;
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
                    background: ${["#fbbf24", "#f59e0b", "#3b82f6", "#ef4444", "#22c55e"][Math.floor(Math.random() * 5)]};
                    border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
                    animation: quiz6-confettiFall ${2 + Math.random() * 3}s ease-in forwards;
                    z-index: 1000;
                    transform: rotate(${Math.random() * 360}deg);
                `;
                document.body.appendChild(confetti);

                setTimeout(() => {
                    if (confetti.parentNode) confetti.parentNode.removeChild(confetti);
                }, 5000);
            }, i * 100);
        }
    }
}


function injectAplikasiQuizGameCSS() {
    if (document.getElementById('aplikasi-quiz-game-css')) return;
        const link = document.createElement('link');
    link.id = 'aplikasi-quiz-game-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'appications-game.css';
    
    document.head.appendChild(link);
}

// Export function ke global scope
window.createApplicationQuizGame = createApplicationQuizGame;