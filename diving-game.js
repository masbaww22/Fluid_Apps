function createDepthDiverGameEnhanced(container) {
    const ASSET_PATHS = {
        diver: 'assets/diving-game/diver.png'
    };
    
    const gameState = {
        currentDepth: 0,
        waterDensity: 1025,
        gravity: 9.8,
        maxDepth: 100,
        gameCompleted: false,
        currentQuestion: null,
        targetDepth: 0,
        attempts: 0,
        marineLifeSpotted: [],
        discoveredDepths: [],
        
        questions: [
            {
                id: 1,
                story: "🌊 <strong>Ekspedisi Kapal Karam:</strong> Sebuah kapal pembawa harta kerajaan karam di Teluk Tekanan. Menurut arsip kuno, peti harta berada di kedalaman tertentu.",
                question: "Jika ρ air laut = 1025 kg/m³ dan g = 9.8 m/s², hitung tekanan hidrostatis pada kedalaman <strong>25 meter</strong> tempat kapal karam berada!",
                answer: 1025 * 9.8 * 25,
                depth: 25,
                hint: "Gunakan rumus P = ρ × g × h",
                treasure: { 
                    emoji: "💎", 
                    name: "Permata Kerajaan", 
                    value: 100, 
                    description: "Permata langka dari kapal kerajaan yang karam" 
                },
                zone: "SUNLIGHT ZONE"
            },
            {
                id: 2,
                story: "🔬 <strong>Penelitian Biologi Laut:</strong> Para ilmuwan membutuhkan sampel alga bioluminescent untuk penelitian medis. Alga ini hanya hidup pada tekanan tertentu.",
                question: "Alga bioluminescent tumbuh optimal pada tekanan <strong>401.800 Pa</strong>. Pada kedalaman berapa kita harus mengambil sampel?",
                answer: 401800,
                depth: 40,
                hint: "Rumus: h = P ÷ (ρ × g)",
                treasure: { 
                    emoji: "🧪", 
                    name: "Sampel Alga Glow", 
                    value: 120, 
                    description: "Alga bercahaya untuk penelitian kanker" 
                },
                zone: "TWILIGHT ZONE"
            },
            {
                id: 3,
                story: "🔐 <strong>Peti Misterius Bawah Laut:</strong> Penyelam menemukan peti kuno dengan sistem pengaman tekanan. Peti hanya terbuka pada tekanan yang tepat.",
                question: "Kunci peti hanya terbuka pada tekanan <strong>602.700 Pa</strong>. Kamu harus menyelam sampai kedalaman berapa?",
                answer: 602700,
                depth: 60,
                hint: "Perhatikan satuan: 1 Pa = 1 N/m²",
                treasure: { 
                    emoji: "🗝️", 
                    name: "Kunci Emas Kuno", 
                    value: 150, 
                    description: "Kunci untuk membuka peti harta utama" 
                },
                zone: "MIDNIGHT ZONE"
            },
            {
                id: 4,
                story: "🐙 <strong>Penyelamatan Gurita Raksasa:</strong> Seekor gurita raksasa terjebak di jaring ikan. Untuk membebaskannya, kita perlu tahu tekanan di lokasinya.",
                question: "Gurita raksasa terjebak di kedalaman <strong>15 meter</strong>. Berapa tekanan yang dialami untuk membebaskannya?",
                answer: 1025 * 9.8 * 15,
                depth: 15,
                hint: "P = ρ × g × h, ρ = 1025 kg/m³",
                treasure: { 
                    emoji: "🐙", 
                    name: "Patung Gurita", 
                    value: 90, 
                    description: "Patung perunggu untuk mengenang penyelamatan" 
                },
                zone: "SUNLIGHT ZONE"
            },
            {
                id: 5,
                story: "🏛️ <strong>Gerbang Kota Atlantis:</strong> Legenda mengatakan gerbang kota yang hilang hanya muncul jika penyelam bisa menahan tekanan abyssal.",
                question: "Gerbang Atlantis berada di kedalaman <strong>85 meter</strong>. Berapa tekanan yang harus ditahan baju selam?",
                answer: 1025 * 9.8 * 85,
                depth: 85,
                hint: "Ini tekanan yang sangat besar! Hitung dengan teliti!",
                treasure: { 
                    emoji: "🏆", 
                    name: "Medali Atlantis", 
                    value: 200, 
                    description: "Medali kehormatan dari kota yang hilang" 
                },
                zone: "ABYSSAL ZONE"
            },
            {
                id: 6,
                story: "⚓ <strong>Jangkar Kapal Perang:</strong> Arkeolog menemukan jangkar kapal perang kuno yang sangat berat. Perlu diketahui tekanan untuk mengangkatnya.",
                question: "Jangkar kapal perang berada di kedalaman <strong>35 meter</strong>. Hitung tekanan hidrostatis di lokasi tersebut!",
                answer: 1025 * 9.8 * 35,
                depth: 35,
                hint: "ρ air laut = 1025 kg/m³, g = 9.8 m/s²",
                treasure: { 
                    emoji: "⚓", 
                    name: "Jangkar Kuno", 
                    value: 110, 
                    description: "Jangkar kapal perang dari abad ke-18" 
                },
                zone: "TWILIGHT ZONE"
            }
        ],
        
        marineLifeDatabase: {
            0: { 
                emoji: "🐠", 
                name: "Ikan Badut", 
                depth: "0-15m", 
                fact: "Hidup bersama anemon laut",
                speed: 0.5,
                movement: "swim"
            },
            10: { 
                emoji: "🦑", 
                name: "Cumi-cumi", 
                depth: "10-40m", 
                fact: "Bisa mengubah warna kulit",
                speed: 0.8,
                movement: "hover"
            },
            25: { 
                emoji: "🦈", 
                name: "Hiu Karang", 
                depth: "25-60m", 
                fact: "Memiliki 7 indra",
                speed: 0.3,
                movement: "patrol"
            },
            40: { 
                emoji: "🐙", 
                name: "Gurita", 
                depth: "40-100m", 
                fact: "Pintar dan bisa memecahkan masalah",
                speed: 0.6,
                movement: "float"
            },
            60: { 
                emoji: "🎣", 
                name: "Anglerfish", 
                depth: "60-100m", 
                fact: "Memiliki lampu di kepalanya",
                speed: 0.4,
                movement: "hover"
            },
            85: { 
                emoji: "👾", 
                name: "Vampire Squid", 
                depth: "85-100m", 
                fact: "Hidup di zona midnight",
                speed: 0.7,
                movement: "drift"
            }
        }
    };

    let oceanEffectsInitialized = false;
    let bubbleInterval;
    let marineMovementInterval;
    let marineCreatures = [];
    
    const oceanEffects = {
        bubbleConfig: {
            small: { size: 8, duration: 4 },
            medium: { size: 12, duration: 5 },
            large: { size: 18, duration: 6 }
        }
    };
    
    let usedQuestions = JSON.parse(localStorage.getItem('divingGameUsedQuestions') || '[]');
    let availableQuestions = gameState.questions.filter(q => !usedQuestions.includes(q.id));
    
    if (availableQuestions.length === 0) {
        usedQuestions = [];
        availableQuestions = gameState.questions;
        localStorage.setItem('divingGameUsedQuestions', JSON.stringify([]));
    }
    
    gameState.currentQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    gameState.targetDepth = gameState.currentQuestion.depth;
    
    usedQuestions.push(gameState.currentQuestion.id);
    localStorage.setItem('divingGameUsedQuestions', JSON.stringify(usedQuestions));

    loadDivingGameCSS();
    
    const sounds = {
        bubble: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-bubbles-in-the-water-1185.mp3'),
        correct: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3'),
        wrong: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3'),
        depthChange: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3')
    };
    
    Object.values(sounds).forEach(sound => {
        sound.volume = 0.3;
        sound.preload = 'auto';
    });

    const gameHTML = `
        <div class="diver-game-container">
            <div class="diver-game-header">
                <h3>TEKANAN HIDROSTATIS - TANTANGAN LAUT DALAM</h3>
                <div class="diver-story-text">${gameState.currentQuestion.story}</div>
                
                <div class="diver-challenge-box">
                    <div class="diver-challenge-icon">❓</div>
                    <div class="diver-challenge-text">
                        <strong>TANTANGAN:</strong> ${gameState.currentQuestion.question}
                    </div>
                </div>
                
                <div class="diver-attempts-counter">
                    <span class="diver-attempt-icon">🎯</span>
                    Percobaan: <span id="diver-attemptCount">0</span> | 
                    <button class="diver-hint-btn" id="diver-showHintBtn">
                        <i class="fas fa-lightbulb"></i> Petunjuk
                    </button>
                </div>
            </div>

            <div class="diver-game-content">
                <div class="diver-ocean-column">
                    <div class="diver-ocean-container">
                        <div class="diver-diver" id="diver-gameDiver">
                            <div class="diver-diver-emoji" id="diver-diverImageContainer">
                                <img src="${ASSET_PATHS.diver}" 
                                     alt="Penyelam" 
                                     class="diver-diver-img"
                                     id="diver-diverImage"
                                     style="width: 50px; height: 50px; object-fit: contain;">
                            </div>
                            <div class="diver-diver-bubble">💨</div>
                        </div>
                        
                        <div class="diver-marine-life" id="diver-marineLifeContainer"></div>

                        <div class="diver-simple-markers">
                            <div class="diver-simple-marker diver-top">0m</div>
                            <div class="diver-simple-marker diver-middle">50m</div>
                            <div class="diver-simple-marker diver-bottom">100m</div>
                        </div>
                    </div>

                    <div class="diver-zone-display">
                        <div class="diver-zone-indicator" id="diver-currentZone">${gameState.currentQuestion.zone}</div>
                        <div class="diver-zone-depth">Kedalaman: <span id="diver-currentDepthDisplay">0</span> m</div>
                    </div>

                    <div class="diver-diver-controls">
                        <button class="diver-btn diver-control-btn diver-up-btn" id="diver-moveUp5">
                            ⬆️
                        </button>
                        
                        <button class="diver-btn diver-treasure-btn diver-reward-btn diver-yellow-btn" id="diver-takeRewardBtn">
                            💰
                        </button>
                        
                        <button class="diver-btn diver-control-btn diver-down-btn" id="diver-moveDown5">
                            ⬇️
                        </button>
                    </div>
                    
                    <!-- STATUS FEEDBACK CONTAINER - TEMPAT ALERT DISPLAY -->
                    <div class="diver-status-feedback-container" id="diver-statusFeedbackContainer">
                        <div class="diver-game-feedback" id="diver-gameFeedback">
                            <div class="diver-feedback-message">
                                <i class="fas fa-compass"></i> Hitung tekanan yang benar dan jelajahi kedalaman!
                            </div>
                        </div>
                        
                        <!-- CARD SUCCESS - akan ditampilkan saat game selesai -->
                        <div class="diver-success-card" id="diver-successCard" style="display: none;">
                            <div class="diver-success-card-header">
                                <div class="diver-success-emoji">🏆</div>
                                <h4 class="diver-success-title">SUKSES!</h4>
                                <button class="diver-close-success" id="diver-closeSuccessCard">&times;</button>
                            </div>
                            <div class="diver-success-card-body">
                                <div class="diver-success-message">Perhitunganmu Tepat!</div>
                                <div class="diver-treasure-display" id="diver-treasureDisplay"></div>
                                <div class="diver-completion-note">
                                    <p><strong>Selamat! Kamu berhasil menyelesaikan tantangan!</strong></p>
                                    <p>Tutup game ini dan buka kembali untuk soal yang berbeda.</p>
                                </div>
                            </div>
                            <div class="diver-success-card-footer">
                                <button class="diver-btn diver-primary-btn" id="diver-completeGameBtn">
                                    <i class="fas fa-check"></i> Selesaikan Game
                                </button>
                            </div>
                        </div>
                    </div>
                    
                </div>

                <div class="diver-info-column">
                    <div class="diver-status-card">
                        <h4><i class="fas fa-swimmer"></i> STATUS PENYELAM</h4>
                        <div class="diver-status-item">
                            <span class="diver-status-label">Kedalaman:</span>
                            <span class="diver-status-value" id="diver-depthDisplay">0 m</span>
                        </div>
                        <div class="diver-status-item">
                            <span class="diver-status-label">Tekanan:</span>
                            <span class="diver-status-value" id="diver-currentPressureDisplay">0 Pa</span>
                        </div>
                        <div class="diver-status-item">
                            <span class="diver-status-label">Target:</span>
                            <span class="diver-status-value">${gameState.targetDepth} m</span>
                        </div>
                    </div>

                    <div class="diver-pressure-chart">
                        <h4><i class="fas fa-chart-bar"></i> GRAFIK TEKANAN</h4>
                        <div class="diver-chart-container">
                            <div class="diver-chart-y-axis">
                                <span>Tekanan (Pa)</span>
                            </div>
                            <div class="diver-chart-content">
                                <div class="diver-chart-bar-container">
                                    <div class="diver-chart-bar" id="diver-pressureBar"></div>
                                </div>
                                <div class="diver-chart-x-axis">
                                    <span>Kedalaman (m)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="diver-formula-card">
                        <h4><i class="fas fa-calculator"></i> RUMUS & PERHITUNGAN</h4>
                        <div class="diver-formula-display">
                            <div class="diver-formula-main">P = ρ × g × h</div>
                            <div class="diver-formula-details">
                                <div>ρ (massa jenis) = 1025 kg/m³</div>
                                <div>g (gravitasi) = 9.8 m/s²</div>
                                <div>h (kedalaman) = <span id="diver-currentDepthFormula">0</span> m</div>
                            </div>
                            <div class="diver-calculation">
                                P = 1025 × 9.8 × <span id="diver-currentDepthCalc">0</span>
                            </div>
                            <div class="diver-result" id="diver-currentCalculationResult">= 0 Pa</div>
                        </div>
                    </div>
                    
                    <!-- HINT MODAL - masih tetap ada -->
                    <div class="diver-hint-modal" id="diver-hintModal">
                        <div class="diver-modal-content">
                            <div class="diver-modal-header">
                                <h3><i class="fas fa-lightbulb"></i> PETUNJUK</h3>
                                <button class="diver-close-modal" id="diver-closeHintModal">&times;</button>
                            </div>
                            <div class="diver-modal-body">
                                <div id="diver-hintContent">${gameState.currentQuestion.hint}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="diver-bottom-section">
                <div class="diver-action-buttons">
                    <button class="diver-btn diver-back-to-map-btn" id="backToGameMapBtn">
                        <i class="fas fa-map"></i> Kembali ke Peta
                    </button>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = gameHTML;
    
    // Setup fungsi-fungsi yang sama seperti sebelumnya
    function setupDiverImage() {
        const diverImg = document.getElementById('diver-diverImage');
        if (!diverImg) return;
        
        diverImg.onerror = function() {
            console.warn('Gambar diver gagal dimuat, menggunakan emoji fallback');
            this.parentElement.innerHTML = '🤿';
            this.parentElement.style.cssText = `
                font-size: 40px;
                display: flex;
                justify-content: center;
                align-items: center;
            `;
        };
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes diverMoveUp {
                0% { transform: translateY(0); }
                50% { transform: translateY(-8px); }
                100% { transform: translateY(0); }
            }
            
            @keyframes diverMoveDown {
                0% { transform: translateY(0); }
                50% { transform: translateY(8px); }
                100% { transform: translateY(0); }
            }
            
            .diver-diver-moving-up {
                animation: diverMoveUp 0.5s ease-in-out;
            }
            
            .diver-diver-moving-down {
                animation: diverMoveDown 0.5s ease-in-out;
        }
        
        /* STYLING UNTUK SUCCESS CARD */
        .diver-success-card {
            background: linear-gradient(135deg, rgba(30, 58, 138, 0.95), rgba(15, 23, 42, 0.95));
            border: 3px solid #fbbf24;
            border-radius: 15px;
            margin-top: 15px;
            padding: 20px;
            box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
            animation: slideDown 0.5s ease-out;
            position: relative;
            overflow: hidden;
        }
        
        .diver-success-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #fbbf24, #f59e0b, #fbbf24);
        }
        
        .diver-success-card-header {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid rgba(251, 191, 36, 0.3);
        }
        
        .diver-success-emoji {
            font-size: 2.5em;
            animation: bounce 1s infinite;
        }
        
        .diver-success-title {
            color: #fbbf24;
            margin: 0;
            flex: 1;
            font-size: 1.4em;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .diver-close-success {
            background: rgba(251, 191, 36, 0.2);
            border: 1px solid #fbbf24;
            color: #fbbf24;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            font-size: 1.2em;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }
        
        .diver-close-success:hover {
            background: #fbbf24;
            color: #1e3a8a;
            transform: scale(1.1);
        }
        
        .diver-success-card-body {
            padding: 15px 0;
        }
        
        .diver-success-message {
            color: #fff;
            font-size: 1.2em;
            text-align: center;
            margin-bottom: 20px;
            padding: 10px;
            background: rgba(251, 191, 36, 0.1);
            border-radius: 8px;
            border-left: 4px solid #fbbf24;
        }
        
        .diver-treasure-display {
            background: rgba(255, 255, 255, 0.05);
            border: 2px solid rgba(251, 191, 36, 0.5);
            border-radius: 12px;
            padding: 15px;
            margin: 15px 0;
            text-align: center;
        }
        
        .diver-completion-note {
            color: #cbd5e1;
            font-size: 0.9em;
            margin-top: 15px;
            padding: 10px;
            background: rgba(0, 0, 0, 0.2);
            border-radius: 8px;
            text-align: center;
        }
        
        .diver-success-card-footer {
            margin-top: 20px;
            text-align: center;
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        `;
        document.head.appendChild(style);
    }
    
    function animateDiverMovement(direction) {
        const diverImg = document.getElementById('diver-diverImage');
        if (!diverImg) return;
        
        diverImg.classList.remove('diver-diver-moving-up', 'diver-diver-moving-down');
        
        if (direction === 'up') {
            diverImg.classList.add('diver-diver-moving-up');
        } else if (direction === 'down') {
            diverImg.classList.add('diver-diver-moving-down');
        }
        
        setTimeout(() => {
            diverImg.classList.remove('diver-diver-moving-up', 'diver-diver-moving-down');
        }, 500);
    }
    
    function createMarineCreature(marineData, depth) {
        return {
            id: Date.now() + Math.random(),
            emoji: marineData.emoji,
            name: marineData.name,
            fact: marineData.fact,
            depth: depth,
            speed: marineData.speed || 0.5,
            movement: marineData.movement || 'swim',
            element: null,
            position: {
                x: 20 + Math.random() * 60,
                y: (depth / gameState.maxDepth) * 90
            },
            direction: Math.random() > 0.5 ? 1 : -1,
            targetX: null,
            targetY: null,
            isMoving: true
        };
    }
    
    function spawnMarineCreatures() {
        marineCreatures = [];
        
        for (const [depthKey, marineData] of Object.entries(gameState.marineLifeDatabase)) {
            const spawnDepth = parseInt(depthKey);
            if (Math.abs(gameState.currentDepth - spawnDepth) <= 5) {
                const count = Math.floor(Math.random() * 3) + 1;
                for (let i = 0; i < count; i++) {
                    const creature = createMarineCreature(marineData, spawnDepth);
                    marineCreatures.push(creature);
                    
                    const marineString = `${marineData.emoji} ${marineData.name}`;
                    if (!gameState.marineLifeSpotted.includes(marineString)) {
                        gameState.marineLifeSpotted.push(marineString);
                    }
                }
            }
        }
        
        renderMarineCreatures();
        startMarineMovement();
    }
    
    function renderMarineCreatures() {
        const marineContainer = document.getElementById('diver-marineLifeContainer');
        if (!marineContainer) return;
        
        marineContainer.innerHTML = '';
        
        marineCreatures.forEach(creature => {
            const marineElement = document.createElement('div');
            marineElement.className = 'diver-marine-creature';
            marineElement.innerHTML = creature.emoji;
            marineElement.title = `${creature.name}: ${creature.fact}`;
            marineElement.dataset.id = creature.id;
            
            marineElement.style.cssText = `
                position: absolute;
                left: ${creature.position.x}%;
                top: ${creature.position.y}%;
                font-size: 24px;
                cursor: pointer;
                transition: all ${creature.speed}s ease-in-out;
                z-index: 5;
                filter: drop-shadow(0 2px 3px rgba(0,0,0,0.3));
            `;
            
            if (creature.movement === 'swim') {
                marineElement.style.animation = `swimAnimation ${2 / creature.speed}s infinite alternate ease-in-out`;
            } else if (creature.movement === 'hover') {
                marineElement.style.animation = `hoverAnimation ${3 / creature.speed}s infinite ease-in-out`;
            } else if (creature.movement === 'patrol') {
                marineElement.style.animation = `patrolAnimation ${4 / creature.speed}s infinite linear`;
            } else if (creature.movement === 'float') {
                marineElement.style.animation = `floatAnimation ${5 / creature.speed}s infinite ease-in-out`;
            } else if (creature.movement === 'drift') {
                marineElement.style.animation = `driftAnimation ${6 / creature.speed}s infinite ease-in-out`;
            }
            
            marineContainer.appendChild(marineElement);
            creature.element = marineElement;
        });
        
        addMarineAnimationStyles();
    }
    
    function addMarineAnimationStyles() {
        if (document.getElementById('diver-marine-animation-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'diver-marine-animation-styles';
        style.textContent = `
            @keyframes swimAnimation {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                50% { transform: translateY(-5px) rotate(5deg); }
            }
            
            @keyframes hoverAnimation {
                0%, 100% { transform: translateY(0) scale(1); }
                50% { transform: translateY(-3px) scale(1.05); }
            }
            
            @keyframes patrolAnimation {
                0% { transform: translateX(0) translateY(0); }
                25% { transform: translateX(10px) translateY(-5px); }
                50% { transform: translateX(0) translateY(-10px); }
                75% { transform: translateX(-10px) translateY(-5px); }
                100% { transform: translateX(0) translateY(0); }
            }
            
            @keyframes floatAnimation {
                0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
                50% { transform: translateY(-8px) rotate(10deg); opacity: 1; }
            }
            
            @keyframes driftAnimation {
                0% { transform: translateX(0) translateY(0) rotate(0deg); }
                33% { transform: translateX(15px) translateY(-5px) rotate(5deg); }
                66% { transform: translateX(-10px) translateY(-8px) rotate(-5deg); }
                100% { transform: translateX(0) translateY(0) rotate(0deg); }
            }
            
            .diver-marine-creature:hover {
                transform: scale(1.2) !important;
                filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.7)) !important;
                z-index: 10 !important;
                transition: transform 0.3s ease !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    function startMarineMovement() {
        if (marineMovementInterval) clearInterval(marineMovementInterval);
        
        marineMovementInterval = setInterval(() => {
            moveMarineCreatures();
        }, 16);
    }
    
    function moveMarineCreatures() {
        marineCreatures.forEach(creature => {
            if (!creature.isMoving || !creature.element) return;
            
            if (!creature.targetX || !creature.targetY || 
                Math.abs(creature.position.x - creature.targetX) < 1 ||
                Math.abs(creature.position.y - creature.targetY) < 1) {
                
                switch(creature.movement) {
                    case 'swim':
                        creature.targetX = Math.max(10, Math.min(90, creature.position.x + (Math.random() * 20 - 10)));
                        creature.targetY = Math.max(5, Math.min(95, creature.position.y + (Math.random() * 10 - 5)));
                        break;
                    case 'hover':
                        creature.targetX = creature.position.x + (Math.random() * 5 - 2.5);
                        creature.targetY = creature.position.y + (Math.random() * 3 - 1.5);
                        break;
                    case 'patrol':
                        creature.direction *= Math.random() > 0.7 ? -1 : 1;
                        creature.targetX = Math.max(15, Math.min(85, creature.position.x + (creature.direction * 15)));
                        creature.targetY = Math.max(10, Math.min(90, creature.position.y + (Math.random() * 8 - 4)));
                        break;
                    case 'float':
                        creature.targetX = creature.position.x + (Math.random() * 8 - 4);
                        creature.targetY = Math.max(8, Math.min(92, creature.position.y + (Math.random() * 6 - 3)));
                        break;
                    case 'drift':
                        creature.targetX = Math.max(5, Math.min(95, creature.position.x + (Math.random() * 12 - 6)));
                        creature.targetY = Math.max(3, Math.min(97, creature.position.y + (Math.random() * 4 - 2)));
                        break;
                    default:
                        creature.targetX = creature.position.x;
                        creature.targetY = creature.position.y;
                }
            }
            
            const dx = creature.targetX - creature.position.x;
            const dy = creature.targetY - creature.position.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 0.5) {
                const moveSpeed = creature.speed * 0.8;
                
                const lerpFactor = 0.1;
                creature.position.x += (creature.targetX - creature.position.x) * lerpFactor;
                creature.position.y += (creature.targetY - creature.position.y) * lerpFactor;
                
                creature.element.style.transition = `left ${0.3/creature.speed}s ease, top ${0.3/creature.speed}s ease`;
                creature.element.style.left = `${creature.position.x}%`;
                creature.element.style.top = `${creature.position.y}%`;
            }
        });
    }
    
    function initializeOceanEffects() {
        if (oceanEffectsInitialized) return;
        
        const oceanContainer = document.querySelector('.diver-ocean-container');
        if (!oceanContainer) return;
        
        const rayContainer = document.createElement('div');
        rayContainer.className = 'diver-ocean-light-rays';
        
        for (let i = 0; i < 4; i++) {
            const ray = document.createElement('div');
            ray.className = 'diver-ray';
            ray.style.left = `${20 + (i * 20)}%`;
            ray.style.animationDelay = `${i * 3}s`;
            rayContainer.appendChild(ray);
        }
        
        oceanContainer.appendChild(rayContainer);
        
        startBubbleSystem(oceanContainer);
        
        oceanEffectsInitialized = true;
    }
    
    function startBubbleSystem(container) {
        if (bubbleInterval) clearInterval(bubbleInterval);
        
        let bubbleContainer = container.querySelector('.diver-bubble-system');
        if (!bubbleContainer) {
            bubbleContainer = document.createElement('div');
            bubbleContainer.className = 'diver-bubble-system';
            container.appendChild(bubbleContainer);
        }
        
        generateBubbles(bubbleContainer, 10);
        
        bubbleInterval = setInterval(() => {
            if (gameState.currentDepth > 0) {
                generateBubbles(bubbleContainer, 3);
            }
        }, 1500);
    }
    
    function generateBubbles(container, count) {
        const depthFactor = gameState.currentDepth / gameState.maxDepth;
        const bubbleCount = Math.floor(count * (1 + depthFactor));
        
        for (let i = 0; i < bubbleCount; i++) {
            setTimeout(() => {
                const bubble = document.createElement('div');
                const type = ['small', 'medium', 'large'][Math.floor(Math.random() * 3)];
                const config = oceanEffects.bubbleConfig[type];
                
                bubble.className = `diver-bubble diver-${type}`;
                bubble.style.cssText = `
                    width: ${config.size}px;
                    height: ${config.size}px;
                    left: ${Math.random() * 95}%;
                    bottom: 0;
                    animation-delay: ${Math.random() * 2}s;
                    animation-duration: ${config.duration * (0.8 + depthFactor * 0.4)}s;
                `;
                
                container.appendChild(bubble);
                
                setTimeout(() => {
                    if (bubble.parentNode === container) {
                        container.removeChild(bubble);
                    }
                }, config.duration * 1000);
                
            }, i * 100);
        }
    }
    
    function updateBubbleIntensity() {
        const depthFactor = gameState.currentDepth / gameState.maxDepth;
        
        const bubbles = document.querySelectorAll('.diver-bubble');
        bubbles.forEach(bubble => {
            const currentDuration = parseFloat(bubble.style.animationDuration);
            if (!isNaN(currentDuration)) {
                const newDuration = currentDuration * (0.9 + depthFactor * 0.2);
                bubble.style.animationDuration = `${Math.max(2, Math.min(8, newDuration))}s`;
            }
        });
    }
    
    function updateOceanVisuals() {
        const oceanContainer = document.querySelector('.diver-ocean-container');
        if (!oceanContainer) return;
        
        const depthFactor = gameState.currentDepth / gameState.maxDepth;
        const darkness = Math.min(0.7, depthFactor * 0.7);
        
        oceanContainer.style.background = `
            linear-gradient(180deg, 
                rgba(74, 144, 226, ${1 - darkness}) 0%, 
                rgba(30, 111, 168, ${1 - darkness * 0.8}) 20%, 
                rgba(15, 76, 117, ${1 - darkness * 0.6}) 40%, 
                rgba(9, 53, 82, ${1 - darkness * 0.4}) 60%, 
                rgba(8, 32, 50, ${1 - darkness * 0.2}) 80%, 
                rgba(5, 15, 26, 1) 100%
            )
        `;
        
        updateZoneDisplay();
    }
    
    function createMovementBubbles(direction) {
        const diver = document.getElementById('diver-gameDiver');
        if (!diver) return;
        
        const bubbleCount = direction === 'down' ? 8 : 5;
        
        for (let i = 0; i < bubbleCount; i++) {
            setTimeout(() => {
                const bubble = document.createElement('div');
                bubble.className = 'diver-movement-bubble';
                bubble.style.cssText = `
                    position: absolute;
                    width: ${4 + Math.random() * 4}px;
                    height: ${4 + Math.random() * 4}px;
                    background: radial-gradient(circle at 30% 30%, 
                        rgba(255, 255, 255, 0.9), 
                        rgba(173, 216, 230, 0.3));
                    border-radius: 50%;
                    bottom: 20px;
                    left: ${30 + Math.random() * 40}%;
                    animation: movementBubbleFloat ${1 + Math.random()}s ease-out forwards;
                    z-index: 99;
                `;
                
                diver.appendChild(bubble);
                
                setTimeout(() => {
                    if (bubble.parentNode === diver) {
                        diver.removeChild(bubble);
                    }
                }, 1500);
                
            }, i * 50);
        }
    }
    
    function createTreasureEffects() {
        const oceanContainer = document.querySelector('.diver-ocean-container');
        if (!oceanContainer) return;
        
        const goldenGlow = document.createElement('div');
        goldenGlow.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle at 50% 50%, 
                rgba(255, 215, 0, 0.3), 
                transparent 70%);
            animation: treasureGlow 2s ease-out;
            z-index: 100;
            pointer-events: none;
        `;
        oceanContainer.appendChild(goldenGlow);
        
        setTimeout(() => {
            if (goldenGlow.parentNode === oceanContainer) {
                oceanContainer.removeChild(goldenGlow);
            }
        }, 2000);
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.innerHTML = ['💎', '✨', '⭐', '🔶', '💠'][Math.floor(Math.random() * 5)];
                particle.style.cssText = `
                    position: absolute;
                    font-size: 20px;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    animation: treasureParticle 1.5s ease-out forwards;
                    z-index: 101;
                `;
                oceanContainer.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode === oceanContainer) {
                        oceanContainer.removeChild(particle);
                    }
                }, 1500);
            }, i * 50);
        }
    }
    
    function createErrorEffects() {
        const oceanContainer = document.querySelector('.diver-ocean-container');
        if (!oceanContainer) return;
        
        oceanContainer.style.animation = 'errorShake 0.5s ease-in-out';
        
        const redFlash = document.createElement('div');
        redFlash.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(255, 0, 0, 0.2);
            animation: redFlash 0.3s ease-out;
            z-index: 100;
            pointer-events: none;
        `;
        oceanContainer.appendChild(redFlash);
        
        setTimeout(() => {
            oceanContainer.style.animation = '';
            if (redFlash.parentNode === oceanContainer) {
                oceanContainer.removeChild(redFlash);
            }
        }, 500);
    }
    
    function cleanupGame() {
        if (bubbleInterval) clearInterval(bubbleInterval);
        if (marineMovementInterval) clearInterval(marineMovementInterval);
        
        const effects = [
            '.diver-ocean-light-rays',
            '.diver-bubble-system'
        ];
        
        effects.forEach(selector => {
            const element = document.querySelector(selector);
            if (element && element.parentNode) {
                element.parentNode.removeChild(element);
            }
        });
        
        oceanEffectsInitialized = false;
    }

    updateGameDisplay();

    document.getElementById("diver-moveUp5").addEventListener("click", () => moveDiver(-5));
    document.getElementById("diver-moveDown5").addEventListener("click", () => moveDiver(5));
    document.getElementById("diver-takeRewardBtn").addEventListener("click", takeReward);
    document.getElementById("backToGameMapBtn").addEventListener("click", () => {
        if (window.fromPuzzleChamber) {
            console.log("🔙 Tombol Kembali ke Peta diklik dari Puzzle Chamber");
            
            if (window.closeMateriPopup) {
                window.closeMateriPopup();
            }
            
            setTimeout(() => {
                window.fromPuzzleChamber = false;
                
                if (window.showPuzzleMenu && typeof window.showPuzzleMenu === 'function') {
                    window.showPuzzleMenu();
                    console.log("✅ Puzzle Menu ditampilkan kembali");
                }
            }, 200);
            
            return;
        }
        
        if (window.closeMateriPopup) {
            window.closeMateriPopup();
        }
    });
    document.getElementById("diver-showHintBtn").addEventListener("click", showHint);
    document.getElementById("diver-closeHintModal").addEventListener("click", () => {
        document.getElementById("diver-hintModal").style.display = "none";
    });
    
    // Event listener untuk success card
    document.getElementById("diver-closeSuccessCard").addEventListener("click", () => {
        const successCard = document.getElementById("diver-successCard");
        if (successCard) {
            successCard.style.display = "none";
        }
    });
    
    document.getElementById("diver-completeGameBtn").addEventListener("click", () => {
        if (window.closeMateriPopup) {
            window.closeMateriPopup();
        }
    });

    function calculatePressure(depth) {
        return gameState.waterDensity * gameState.gravity * depth;
    }

    function moveDiver(depthChange) {
        if (gameState.gameCompleted) {
            console.log("Game sudah selesai, tidak bisa bergerak");
            return;
        }

        const newDepth = gameState.currentDepth + depthChange;
        console.log(`Gerak dari ${gameState.currentDepth}m ke ${newDepth}m`);
        
        if (newDepth >= 0 && newDepth <= gameState.maxDepth) {
            const direction = depthChange > 0 ? 'down' : 'up';
            
            animateDiverMovement(direction);
            
            createMovementBubbles(direction);
            
            gameState.currentDepth = newDepth;
            updateGameDisplay();
            updateButtonState();
            
            spawnMarineCreatures();
        } else {
            console.log("Batas kedalaman tercapai");
        }
    }

    function updateGameDisplay() {
        const currentPressure = calculatePressure(gameState.currentDepth);
        const oceanContainer = document.querySelector(".diver-ocean-container");
        const containerHeight = oceanContainer?.offsetHeight || 400;

        document.getElementById("diver-currentDepthDisplay").textContent = gameState.currentDepth;
        document.getElementById("diver-depthDisplay").textContent = `${gameState.currentDepth} m`;
        document.getElementById("diver-currentPressureDisplay").textContent = `${Math.round(currentPressure).toLocaleString()} Pa`;
        document.getElementById("diver-currentDepthFormula").textContent = gameState.currentDepth;
        document.getElementById("diver-currentDepthCalc").textContent = gameState.currentDepth;
        document.getElementById("diver-currentCalculationResult").textContent = `= ${Math.round(currentPressure).toLocaleString()} Pa`;
        document.getElementById("diver-attemptCount").textContent = gameState.attempts;

        const diver = document.getElementById("diver-gameDiver");
        if (diver) {
            const diverPosition = (gameState.currentDepth / gameState.maxDepth) * (containerHeight - 60);
            diver.style.top = `${Math.max(10, diverPosition)}px`;
            
            const diverImg = document.getElementById('diver-diverImage');
            if (diverImg) {
                const depthFactor = gameState.currentDepth / gameState.maxDepth;
                const brightness = Math.max(0.6, 1 - (depthFactor * 0.4));
                const saturation = Math.max(0.8, 1 - (depthFactor * 0.2));
                
                diverImg.style.filter = `
                    brightness(${brightness}) 
                    saturate(${saturation})
                    drop-shadow(0 2px 4px rgba(0,0,0,${0.3 + depthFactor * 0.2}))
                `;
            }
        }

        const pressureBar = document.getElementById("diver-pressureBar");
        if (pressureBar) {
            const pressurePercentage = (currentPressure / 1000000) * 100;
            pressureBar.style.height = `${Math.min(pressurePercentage, 100)}%`;
        }

        if (!oceanEffectsInitialized) {
            setTimeout(initializeOceanEffects, 100);
        }
        
        updateBubbleIntensity();
        updateOceanVisuals();
        updateMarineLog();
        updateBubbleAnimation();
        
        if (sounds.depthChange) {
            sounds.depthChange.currentTime = 0;
            sounds.depthChange.play().catch(e => console.log("Audio error:", e));
        }
    }
    
    function updateZoneDisplay() {
        const zoneElement = document.getElementById('diver-currentZone');
        if (!zoneElement) return;
        
        let zoneName = "SUNLIGHT ZONE";
        let zoneColor = "#4A90E2";
        
        if (gameState.currentDepth >= 85) {
            zoneName = "ABYSSAL ZONE";
            zoneColor = "#082032";
        } else if (gameState.currentDepth >= 60) {
            zoneName = "MIDNIGHT ZONE";
            zoneColor = "#0B3D5F";
        } else if (gameState.currentDepth >= 25) {
            zoneName = "TWILIGHT ZONE";
            zoneColor = "#1A5276";
        }
        
        zoneElement.textContent = zoneName;
        zoneElement.style.backgroundColor = zoneColor;
        zoneElement.style.boxShadow = `0 0 15px ${zoneColor}80`;
    }
    
    function updateMarineLog() {
        // Fungsi ini tetap ada untuk kompatibilitas
    }

    function updateButtonState() {
        const feedback = document.getElementById("diver-gameFeedback");
        const rewardBtn = document.getElementById("diver-takeRewardBtn");

        console.log(`Update button: current=${gameState.currentDepth}m, target=${gameState.targetDepth}m`);

        if (gameState.currentDepth === gameState.targetDepth) {
            if (rewardBtn) rewardBtn.classList.remove("diver-wrong");
            if (feedback) {
                feedback.innerHTML = `
                    <div class="diver-feedback-hint">
                        <span class="diver-hint-emoji">🎯</span>
                        Kedalaman tepat! Tekan tombol Ambil Harta!
                    </div>
                `;
            }
        } else {
            if (rewardBtn) {
                rewardBtn.classList.remove("diver-ready");
                rewardBtn.classList.add("diver-wrong");
            }
            const depthDifference = Math.abs(gameState.currentDepth - gameState.targetDepth);

            if (feedback) {
                if (depthDifference <= 5) {
                    feedback.innerHTML = `
                        <div class="diver-feedback-hint">
                            <span class="diver-hint-emoji">🔍</span>
                            Dekat dengan kedalaman yang tepat!
                        </div>
                    `;
                } else {
                    feedback.innerHTML = `
                        <div class="diver-feedback-hint">
                            <span class="diver-hint-emoji">🌊</span>
                            Terus jelajahi kedalaman yang berbeda!
                        </div>
                    `;
                }
            }
        }
    }

    function takeReward() {
        const rewardBtn = document.getElementById("diver-takeRewardBtn");
        const feedback = document.getElementById("diver-gameFeedback");
        const successCard = document.getElementById("diver-successCard");
        const treasureDisplay = document.getElementById("diver-treasureDisplay");

        if (gameState.currentDepth === gameState.targetDepth && !gameState.gameCompleted) {
            console.log("Ambil hadiah:", gameState.currentQuestion.treasure.name);

            gameState.gameCompleted = true;
            if (rewardBtn) {
                rewardBtn.disabled = true;
                rewardBtn.classList.add("diver-completed");
            }
            
            createTreasureEffects();
            
            const currentIsland = window.currentIslandGame || window.adventureState?.currentIsland || 1;
            const alreadyCompleted = window.islandGameProgress?.[currentIsland]?.completed || false;

            if (alreadyCompleted) {
                if (feedback) {
                    feedback.innerHTML = `
                        <div class="diver-error-message">
                            <div class="diver-error-emoji">🔒</div>
                            <h3>Game Sudah Selesai!</h3>
                            <p>Kamu sudah menyelesaikan game di pulau ini!</p>
                            <p>Lanjutkan ke pulau berikutnya di peta petualangan.</p>
                        </div>
                    `;
                }
                return;
            }

            if (window.completeCurrentIslandGame) {
                window.completeCurrentIslandGame(gameState.currentQuestion.treasure.value);
            }

            console.log(`✅ Completion pulau ${currentIsland}`);

            // TAMPILKAN SUCCESS CARD di dalam status-feedback-container
            if (successCard && treasureDisplay) {
                treasureDisplay.innerHTML = `
                    <div class="diver-treasure-icon">${gameState.currentQuestion.treasure.emoji}</div>
                    <div class="diver-treasure-info">
                        <h4>${gameState.currentQuestion.treasure.name}</h4>
                        <p>${gameState.currentQuestion.treasure.description}</p>
                        <div class="diver-treasure-value">Nilai: ${gameState.currentQuestion.treasure.value} poin</div>
                    </div>
                `;
                
                successCard.style.display = "block";
                
                // Sembunyikan feedback biasa
                if (feedback) {
                    feedback.style.display = "none";
                }
            }
            
            if (sounds.correct) {
                sounds.correct.play().catch(e => console.log("Audio error:", e));
            }
            
            createConfettiEffect();
            
        } else {
            console.log("Salah! Kembali ke atas");
            if (rewardBtn) {
                rewardBtn.classList.add("diver-shake");
                setTimeout(() => rewardBtn.classList.remove("diver-shake"), 500);
            }
            
            createErrorEffects();
            
            gameState.currentDepth = 0;
            updateGameDisplay();

            if (feedback) {
                feedback.innerHTML = `
                    <div class="diver-error-message">
                        <div class="diver-error-emoji">❌</div>
                        <h3>Kedalaman Salah!</h3>
                        <p>Coba hitung lagi tekanan hidrostatisnya!</p>
                        <p><small>Petunjuk: ${gameState.currentQuestion.hint}</small></p>
                    </div>
                `;
            }
            
            // Sembunyikan success card jika ada
            if (successCard) {
                successCard.style.display = "none";
            }
            
            if (sounds.wrong) {
                sounds.wrong.play().catch(e => console.log("Audio error:", e));
            }
        }
        
        updateGameDisplay();
    }
    
    function showHint() {
        const modal = document.getElementById('diver-hintModal');
        const content = document.getElementById('diver-hintContent');
        
        if (modal && content) {
            content.innerHTML = gameState.currentQuestion.hint;
            modal.style.display = 'block';
        }
    }

    function updateBubbleAnimation() {
        const diver = document.getElementById("diver-gameDiver");
        if (diver) {
            const bubble = diver.querySelector(".diver-diver-bubble");
            if (bubble) {
                bubble.style.animation = "none";
                setTimeout(() => {
                    bubble.style.animation = "bubbleFloat 2s ease-in-out infinite";
                }, 10);
            }
        }
    }

    function createConfettiEffect() {
        const oceanContainer = document.querySelector(".diver-ocean-container");
        if (!oceanContainer) return;

        const confettiCount = 20;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement("div");
                confetti.className = "diver-confetti";
                confetti.style.cssText = `
                    position: absolute;
                    top: ${50 + Math.random() * 200}px;
                    left: ${Math.random() * 100}%;
                    font-size: 16px;
                    animation: confettiFall ${1 + Math.random() * 2}s ease-in forwards;
                    z-index: 100;
                `;
                confetti.textContent = ["💎", "💰", "✨", "⭐"][Math.floor(Math.random() * 4)];
                oceanContainer.appendChild(confetti);

                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 3000);
            }, i * 150);
        }
    }
    
    setTimeout(() => {
        setupDiverImage();
    }, 100);
    
    setTimeout(() => {
        if (!oceanEffectsInitialized) {
            initializeOceanEffects();
        }
    }, 1000);
    
    setTimeout(() => {
        spawnMarineCreatures();
    }, 500);
}

function loadDivingGameCSS() {
    if (document.getElementById('diving-game-css')) return;
    
    const link = document.createElement('link');
    link.id = 'diving-game-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'diving-game.css';
    
    document.head.appendChild(link);
}

window.createDepthDiverGameEnhanced = createDepthDiverGameEnhanced;