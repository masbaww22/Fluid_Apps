/* =========================================================== */
/*                   SISTEM PUZZLE CHAMBER                    */
/* =========================================================== */
// Create HTML structure for Puzzle Chamber
function createPuzzleMenuHTML() {
  // Cek progress pulau yang sudah diselesaikan
  const completedIslands = window.islandGameProgress
    ? Object.keys(window.islandGameProgress).filter(
        (island) => window.islandGameProgress[island]?.completed
      )
    : [];

  const puzzleMenuHTML = `
        <div id="puzzleMenu" class="puzzle-menu-overlay" style="display: none;">
            <div class="puzzle-menu-container">
                <div class="puzzle-menu-header">
                    <h2>🏴‍☠️ Puzzle Chamber</h2>
                    <p>Pilih mini game yang ingin dimainkan</p>
                    <button class="close-puzzle-menu" id="closePuzzleMenu">✖</button>
                </div>
                
                <div class="puzzle-menu-content">
                    <!-- Pulau 1 -->
                    <div class="puzzle-game-item ${
                      completedIslands.includes("1") ? "unlocked" : "locked"
                    }" data-island="1">
                        <div class="game-emoji">🌊</div>
                        <div class="game-info">
                            <h4>Tekanan Hidrostatis</h4>
                            <p>Teluk Tekanan Dalam</p>
                            <div class="game-stats">
                                <span class="completion">${
                                  completedIslands.includes("1")
                                    ? "High Score: " +
                                      (window.islandGameProgress[1]?.score || 0)
                                    : "Selesaikan Pulau 1 dulu"
                                }</span>
                            </div>
                        </div>
                        <div class="game-status">
                            <span>${
                              completedIslands.includes("1") ? "✅" : "🔒"
                            }</span>
                        </div>
                    </div>

                    <!-- Pulau 2 -->
                    <div class="puzzle-game-item ${
                      completedIslands.includes("2") ? "unlocked" : "locked"
                    }" data-island="2">
                        <div class="game-emoji">⚓</div>
                        <div class="game-info">
                            <h4>Hukum Pascal</h4>
                            <p>Lembah Dongkrak Hidrolik</p>
                            <div class="game-stats">
                                <span class="completion">${
                                  completedIslands.includes("2")
                                    ? "High Score: " +
                                      (window.islandGameProgress[2]?.score || 0)
                                    : "Selesaikan Pulau 2 dulu"
                                }</span>
                            </div>
                        </div>
                        <div class="game-status">
                            <span>${
                              completedIslands.includes("2") ? "✅" : "🔒"
                            }</span>
                        </div>
                    </div>

                    <!-- Pulau 3 -->
                    <div class="puzzle-game-item ${
                      completedIslands.includes("3") ? "unlocked" : "locked"
                    }" data-island="3">
                        <div class="game-emoji">🚢</div>
                        <div class="game-info">
                            <h4>Hukum Archimedes</h4>
                            <p>Gua Mengapung Terapung</p>
                            <div class="game-stats">
                                <span class="completion">${
                                  completedIslands.includes("3")
                                    ? "High Score: " +
                                      (window.islandGameProgress[3]?.score || 0)
                                    : "Selesaikan Pulau 3 dulu"
                                }</span>
                            </div>
                        </div>
                        <div class="game-status">
                            <span>${
                              completedIslands.includes("3") ? "✅" : "🔒"
                            }</span>
                        </div>
                    </div>

                    <!-- Pulau 4 -->
                    <div class="puzzle-game-item ${
                      completedIslands.includes("4") ? "unlocked" : "locked"
                    }" data-island="4">
                        <div class="game-emoji">💧</div>
                        <div class="game-info">
                            <h4>Viskositas</h4>
                            <p>Sungai Lumpur Viskos</p>
                            <div class="game-stats">
                                <span class="completion">${
                                  completedIslands.includes("4")
                                    ? "High Score: " +
                                      (window.islandGameProgress[4]?.score || 0)
                                    : "Selesaikan Pulau 4 dulu"
                                }</span>
                            </div>
                        </div>
                        <div class="game-status">
                            <span>${
                              completedIslands.includes("4") ? "✅" : "🔒"
                            }</span>
                        </div>
                    </div>

                    <!-- Pulau 5 -->
                    <div class="puzzle-game-item ${
                      completedIslands.includes("5") ? "unlocked" : "locked"
                    }" data-island="5">
                        <div class="game-emoji">🦋</div>
                        <div class="game-info">
                            <h4>Tegangan Permukaan</h4>
                            <p>Danau Kupu-Kupu Air</p>
                            <div class="game-stats">
                                <span class="completion">${
                                  completedIslands.includes("5")
                                    ? "High Score: " +
                                      (window.islandGameProgress[5]?.score || 0)
                                    : "Selesaikan Pulau 5 dulu"
                                }</span>
                            </div>
                        </div>
                        <div class="game-status">
                            <span>${
                              completedIslands.includes("5") ? "✅" : "🔒"
                            }</span>
                        </div>
                    </div>

                    <!-- Pulau 6 -->
                    <div class="puzzle-game-item ${
                      completedIslands.includes("6") ? "unlocked" : "locked"
                    }" data-island="6">
                        <div class="game-emoji">🏆</div>
                        <div class="game-info">
                            <h4>Aplikasi Terintegrasi</h4>
                            <p>Pulau Harta Karun</p>
                            <div class="game-stats">
                                <span class="completion">${
                                  completedIslands.includes("6")
                                    ? "High Score: " +
                                      (window.islandGameProgress[6]?.score || 0)
                                    : "Selesaikan Pulau 6 dulu"
                                }</span>
                            </div>
                        </div>
                        <div class="game-status">
                            <span>${
                              completedIslands.includes("6") ? "✅" : "🔒"
                            }</span>
                        </div>
                    </div>
                </div>

                <div class="puzzle-menu-footer">
                    <div class="total-stats">
                        <div class="stat-item">
                            <span class="stat-label">Games Terbuka</span>
                            <span class="stat-value">${
                              completedIslands.length
                            }/6</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Progress</span>
                            <span class="stat-value">${Math.round(
                              (completedIslands.length / 6) * 100
                            )}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  // Add to body
  document.body.insertAdjacentHTML("beforeend", puzzleMenuHTML);
  console.log("✅ Puzzle Menu HTML created with progress:", completedIslands);
}

// Inject CSS styles dynamically
function injectPuzzleStyles() {
  const styles = `
        /* =========================================================== */
/*                 PUZZLE CHAMBER - ENHANCED CSS               */
/* =========================================================== */

.puzzle-menu-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.92);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    backdrop-filter: blur(12px);
    animation: fadeIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.puzzle-menu-container {
    background: linear-gradient(135deg, 
        #1e3a8a 0%, 
        #3730a3 30%, 
        #1e1b4b 70%, 
        #0f172a 100%);
    border: 3px solid;
    border-image: linear-gradient(135deg, #fbbf24, #f59e0b, #fbbf24) 1;
    border-radius: 24px;
    width: 90%;
    max-width: 520px;
    max-height: 85vh;
    overflow: hidden;
    box-shadow: 
        0 25px 50px rgba(0, 0, 0, 0.6),
        0 0 0 1px rgba(251, 191, 36, 0.1),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    animation: slideUp 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    position: relative;
}

.puzzle-menu-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(251, 191, 36, 0.4), 
        transparent);
}

.puzzle-menu-header {
    background: linear-gradient(135deg, 
        rgba(30, 58, 138, 0.95), 
        rgba(55, 48, 163, 0.9));
    padding: 28px 24px;
    border-bottom: 1px solid rgba(251, 191, 36, 0.3);
    position: relative;
    text-align: center;
    border-radius: 21px 21px 0 0;
    backdrop-filter: blur(10px);
}

.puzzle-menu-header::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 1px;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(251, 191, 36, 0.6), 
        transparent);
}

.puzzle-menu-header h2 {
    color: #fef3c7;
    margin: 0 0 12px 0;
    font-size: 2.2em;
    font-weight: 800;
    text-shadow: 
        0 2px 8px rgba(0, 0, 0, 0.4),
        0 0 20px rgba(251, 191, 36, 0.3);
    letter-spacing: -0.5px;
    background: linear-gradient(135deg, #fef3c7, #fbbf24);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.puzzle-menu-header p {
    color: #e5e7eb;
    margin: 0;
    font-size: 1.05em;
    opacity: 0.9;
    font-weight: 500;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.close-puzzle-menu {
    position: absolute;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, 
        rgba(251, 191, 36, 0.15), 
        rgba(245, 158, 11, 0.1));
    border: 2px solid rgba(251, 191, 36, 0.6);
    color: #fef3c7;
    font-size: 1.3em;
    cursor: pointer;
    padding: 10px;
    border-radius: 12px;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.close-puzzle-menu:hover {
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    color: #1e3a8a;
    transform: scale(1.15) rotate(90deg);
    border-color: #fef3c7;
    box-shadow: 
        0 6px 20px rgba(251, 191, 36, 0.4),
        0 0 30px rgba(251, 191, 36, 0.3);
}

.puzzle-menu-content {
    padding: 28px 24px;
    background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.03), 
        rgba(255, 255, 255, 0.01));
    backdrop-filter: blur(5px);
}

/* Enhanced Game Cards */
.puzzle-game-item {
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.08), 
        rgba(255, 255, 255, 0.02));
    border: 2px solid;
    border-image: linear-gradient(135deg, 
        rgba(75, 85, 99, 0.6), 
        rgba(107, 114, 128, 0.4)) 1;
    border-radius: 18px;
    padding: 22px;
    margin-bottom: 18px;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    position: relative;
    overflow: hidden;
    backdrop-filter: blur(10px);
    box-shadow: 
        0 4px 15px rgba(0, 0, 0, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.puzzle-game-item::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(251, 191, 36, 0.15), 
        transparent);
    transition: left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.puzzle-game-item:hover::before {
    left: 100%;
}

.puzzle-game-item:hover {
    background: linear-gradient(135deg, 
        rgba(251, 191, 36, 0.12), 
        rgba(59, 130, 246, 0.08));
    border-image: linear-gradient(135deg, 
        #fbbf24, 
        #f59e0b, 
        #fbbf24) 1;
    transform: translateY(-5px) scale(1.02);
    box-shadow: 
        0 12px 30px rgba(251, 191, 36, 0.25),
        0 0 40px rgba(251, 191, 36, 0.1),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.puzzle-game-item.unlocked {
    border-image: linear-gradient(135deg, 
        #10b981, 
        #34d399, 
        #10b981) 1;
}

.puzzle-game-item.unlocked:hover {
    border-image: linear-gradient(135deg, 
        #34d399, 
        #10b981, 
        #34d399) 1;
    box-shadow: 
        0 12px 30px rgba(16, 185, 129, 0.25),
        0 0 40px rgba(16, 185, 129, 0.1);
}

/* Game Emoji Styles */
.game-emoji {
    font-size: 3em;
    margin-right: 24px;
    min-width: 80px;
    text-align: center;
    filter: 
        drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))
        drop-shadow(0 0 20px currentColor);
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    position: relative;
    z-index: 2;
}

.puzzle-game-item:hover .game-emoji {
    transform: scale(1.2) rotate(8deg);
    filter: 
        drop-shadow(0 6px 12px rgba(0, 0, 0, 0.4))
        drop-shadow(0 0 30px currentColor);
}

/* Game Info Styles */
.game-info {
    flex: 1;
    position: relative;
    z-index: 2;
}

.game-info h4 {
    color: #fef3c7;
    margin: 0 0 8px 0;
    font-size: 1.4em;
    font-weight: 700;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    background: linear-gradient(135deg, #fef3c7, #fbbf24);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.game-info p {
    color: #d1d5db;
    margin: 0 0 12px 0;
    font-size: 1em;
    opacity: 0.9;
    font-weight: 500;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.game-stats {
    display: flex;
    gap: 16px;
    align-items: center;
}

.completion {
    color: #9ca3af;
    font-size: 0.9em;
    font-style: italic;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    padding: 4px 8px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Game Status Styles */
.game-status {
    margin-left: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 56px;
    position: relative;
    z-index: 2;
}

.game-status span {
    font-size: 2em;
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.4));
}

.puzzle-game-item:hover .game-status span {
    transform: scale(1.3) rotate(10deg);
    filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6));
}

/* Footer Styles */
.puzzle-menu-footer {
    background: linear-gradient(135deg, 
        rgba(30, 58, 138, 0.9), 
        rgba(55, 48, 163, 0.85));
    padding: 24px;
    border-top: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: 0 0 21px 21px;
    backdrop-filter: blur(10px);
}

.total-stats {
    display: flex;
    justify-content: space-around;
    text-align: center;
    gap: 20px;
}

.stat-item {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
}

.stat-item:hover {
    background: rgba(255, 255, 255, 0.08);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.stat-label {
    color: #d1d5db;
    font-size: 0.88em;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-weight: 600;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.stat-value {
    color: #fbbf24;
    font-weight: 800;
    font-size: 1.3em;
    text-shadow: 
        0 2px 4px rgba(0, 0, 0, 0.3),
        0 0 10px rgba(251, 191, 36, 0.3);
}

/* Scrollbar Styles */
.puzzle-menu-container::-webkit-scrollbar {
    width: 10px;
}

.puzzle-menu-container::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 8px;
    margin: 8px 0;
}

.puzzle-menu-container::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    border-radius: 8px;
    border: 2px solid rgba(30, 58, 138, 0.8);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.puzzle-menu-container::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(135deg, #f59e0b, #d97706);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

/* Animations */
@keyframes fadeIn {
    from { 
        opacity: 0; 
        backdrop-filter: blur(0px);
    }
    to { 
        opacity: 1; 
        backdrop-filter: blur(12px);
    }
}

@keyframes slideUp {
    from { 
        opacity: 0;
        transform: translateY(40px) scale(0.95);
    }
    to { 
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* Responsive Design */
@media (max-width: 768px) {
    .puzzle-menu-container {
        width: 95%;
        margin: 15px;
        max-height: 90vh;
        border-radius: 20px;
    }
    
    .puzzle-menu-header {
        padding: 24px 20px;
    }
    
    .puzzle-menu-header h2 {
        font-size: 1.8em;
    }
    
    .puzzle-menu-content {
        padding: 24px 20px;
    }
    
    .puzzle-game-item {
        padding: 20px;
        margin-bottom: 16px;
        border-radius: 16px;
    }
    
    .game-emoji {
        font-size: 2.6em;
        min-width: 60px;
        margin-right: 20px;
    }
    
    .game-info h4 {
        font-size: 1.2em;
    }
    
    .close-puzzle-menu {
        top: 18px;
        right: 18px;
        width: 42px;
        height: 42px;
    }
}

@media (max-width: 480px) {
    .puzzle-game-item {
        padding: 18px;
        flex-direction: column;
        text-align: center;
        gap: 12px;
    }
    
    .game-emoji {
        margin-right: 0;
        margin-bottom: 8px;
        font-size: 2.4em;
        min-width: auto;
    }
    
    .game-status {
        margin-left: 0;
        margin-top: 8px;
    }
    
    .total-stats {
        flex-direction: column;
        gap: 16px;
    }
    
    .stat-item {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        padding: 10px 14px;
    }
    
    .puzzle-menu-header h2 {
        font-size: 1.6em;
    }
    
    .puzzle-menu-header p {
        font-size: 0.95em;
    }
}

/* Special Effects for Different Islands */
.puzzle-game-item[data-island="1"] .game-emoji { color: #60a5fa; } /* Blue for water */
.puzzle-game-item[data-island="2"] .game-emoji { color: #f87171; } /* Red for mechanics */
.puzzle-game-item[data-island="3"] .game-emoji { color: #34d399; } /* Green for buoyancy */
.puzzle-game-item[data-island="4"] .game-emoji { color: #a78bfa; } /* Purple for viscosity */
.puzzle-game-item[data-island="5"] .game-emoji { color: #fbbf24; } /* Yellow for surface tension */
.puzzle-game-item[data-island="6"] .game-emoji { color: #fef3c7; } /* Gold for treasure */

/* Hover color effects */
.puzzle-game-item[data-island="1"]:hover .game-emoji { 
    color: #93c5fd; 
    filter: drop-shadow(0 0 20px #60a5fa);
}
.puzzle-game-item[data-island="2"]:hover .game-emoji { 
    color: #fca5a5; 
    filter: drop-shadow(0 0 20px #f87171);
}
.puzzle-game-item[data-island="3"]:hover .game-emoji { 
    color: #6ee7b7; 
    filter: drop-shadow(0 0 20px #34d399);
}
.puzzle-game-item[data-island="4"]:hover .game-emoji { 
    color: #c4b5fd; 
    filter: drop-shadow(0 0 20px #a78bfa);
}
.puzzle-game-item[data-island="5"]:hover .game-emoji { 
    color: #fde68a; 
    filter: drop-shadow(0 0 20px #fbbf24);
}
.puzzle-game-item[data-island="6"]:hover .game-emoji { 
    color: #fef3c7; 
    filter: drop-shadow(0 0 25px #fbbf24);
}
    /* =========================================================== */
/*                 SCROLL FIXES FOR PUZZLE CHAMBER            */
/* =========================================================== */

/* Fix untuk scroll container */
.puzzle-menu-container {
    /* Pastikan properti ini ada */
    max-height: 80vh;
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch; /* Smooth scroll untuk iOS */
}

/* Fix untuk content area */
.puzzle-menu-content {
    /* Pastikan tidak ada overflow hidden */
    overflow: visible;
    min-height: min-content; /* Pastikan content bisa expand */
}

/* Fix untuk game items container */
.puzzle-game-item {
    /* Pastikan item tidak mempengaruhi scroll */
    flex-shrink: 0;
}

/* Improved scrollbar styling */
.puzzle-menu-container::-webkit-scrollbar {
    width: 12px;
}

.puzzle-menu-container::-webkit-scrollbar-track {
    background: rgba(15, 23, 42, 0.6);
    border-radius: 8px;
    margin: 8px 0;
    border: 1px solid rgba(251, 191, 36, 0.1);
}

.puzzle-menu-container::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #fbbf24, #f59e0b, #d97706);
    border-radius: 8px;
    border: 2px solid rgba(30, 58, 138, 0.8);
    box-shadow: 
        0 2px 8px rgba(0, 0, 0, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.puzzle-menu-container::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(135deg, #f59e0b, #d97706, #b45309);
    box-shadow: 
        0 4px 12px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.puzzle-menu-container::-webkit-scrollbar-corner {
    background: transparent;
}

/* Fix untuk Firefox */
.puzzle-menu-container {
    scrollbar-width: thin;
    scrollbar-color: #fbbf24 rgba(15, 23, 42, 0.6);
}

/* Pastikan overlay tidak menghalangi scroll */
.puzzle-menu-overlay {
    overflow: hidden; /* Prevent body scroll */
}

/* Fix untuk mobile scrolling */
@media (max-width: 768px) {
    .puzzle-menu-container {
        max-height: 85vh;
        -webkit-overflow-scrolling: touch;
    }
    
    .puzzle-menu-content {
        padding-bottom: 20px; /* Extra space untuk scroll */
    }
}

@media (max-width: 480px) {
    .puzzle-menu-container {
        max-height: 90vh;
    }
    
    .puzzle-menu-content {
        padding-bottom: 15px;
    }
}

/* Tambahan untuk memastikan content cukup panjang untuk scroll */
.puzzle-menu-content::after {
    content: '';
    display: block;
    height: 1px;
    margin-top: 10px;
    opacity: 0;
}
    `;

  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
  console.log("✅ Puzzle Chamber styles injected");
}


// GANTI fungsi setupMenuEventListeners dengan ini:
function setupMenuEventListeners() {
  const closeBtn = document.getElementById("closePuzzleMenu");
  const puzzleMenu = document.getElementById("puzzleMenu");

  // Hapus event listener lama jika ada
  if (closeBtn) {
    closeBtn.replaceWith(closeBtn.cloneNode(true));
    document
      .getElementById("closePuzzleMenu")
      .addEventListener("click", closePuzzleMenu);
  }

  // Game items - gunakan event delegation untuk menghindari duplikasi
  const puzzleMenuContent = document.querySelector(".puzzle-menu-content");
  if (puzzleMenuContent) {
    puzzleMenuContent.addEventListener("click", function (e) {
      const gameItem = e.target.closest(".puzzle-game-item");
      if (gameItem) {
        const islandNum = parseInt(gameItem.getAttribute("data-island"));
        startPuzzleGame(islandNum);
      }
    });
  }

  // Close on overlay click
  if (puzzleMenu) {
    puzzleMenu.addEventListener("click", function (e) {
      if (e.target === puzzleMenu) {
        closePuzzleMenu();
      }
    });
  }

  // Close on ESC key - pastikan tidak ada konflik
  document.addEventListener("keydown", function puzzleEscHandler(e) {
    if (e.key === "Escape" && puzzleMenu.style.display === "flex") {
      closePuzzleMenu();
      e.stopImmediatePropagation(); // penting: hentikan propagasi
    }
  });

  console.log("✅ Puzzle Menu event listeners setup");
}

// Tampilkan menu Puzzle
function showPuzzleMenu() {
  const puzzleMenu = document.getElementById("puzzleMenu");
  if (puzzleMenu) {
    puzzleMenu.style.display = "flex";
    console.log("🧩 Puzzle Menu opened");
  }
}

// Tutup menu Puzzle
function closePuzzleMenu() {
  const puzzleMenu = document.getElementById("puzzleMenu");
  if (puzzleMenu) {
    puzzleMenu.style.display = "none";
    console.log("🧩 Puzzle Menu closed");
  }
}

// Mulai game dari Puzzle Chamber
function startPuzzleGame(islandNumber) {
  console.log(`🎮 Starting puzzle game for island ${islandNumber}`);

  // Cek apakah pulau sudah diselesaikan
  const islandCompleted =
    window.islandGameProgress &&
    window.islandGameProgress[islandNumber]?.completed;

  if (!islandCompleted) {
    const islandNames = {
      1: "Teluk Tekanan Dalam (Tekanan Hidrostatis)",
      2: "Lembah Dongkrak Hidrolik (Hukum Pascal)",
      3: "Gua Mengapung Terapung (Hukum Archimedes)",
      4: "Sungai Lumpur Viskos (Viskositas)",
      5: "Danau Kupu-Kupu Air (Tegangan Permukaan)",
      6: "Pulau Harta Karun (Aplikasi Terintegrasi)",
    };

    const islandName = islandNames[islandNumber] || `Pulau ${islandNumber}`;

    showPirateAlert({
      emoji: "🔒",
      title: `Game ${islandName} Terkunci!`,
      message: `Kamu harus menyelesaikan <strong>Mini Game di ${islandName}</strong> terlebih dahulu dalam petualangan utama!<br><br>Kunjungi pulau tersebut dan selesaikan tantangan mini game-nya untuk membuka akses di Puzzle Chamber.`,
      showCancel: false,
      confirmText: "Ke Petualangan Utama",
    }).then(() => {
      // Tutup menu dan buka petualangan utama ke pulau tersebut
      closePuzzleMenu();
      if (typeof openIslandContentWithValidation === "function") {
        openIslandContentWithValidation(islandNumber);
      }
    });
    return;
  }

  // Jika sudah selesai, lanjutkan ke game
  window.fromPuzzleChamber = true;
  window.puzzleCurrentIsland = islandNumber;
  closePuzzleMenu();

  // Buka game sesuai pulau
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

    // Gunakan fungsi yang sudah ada di sistem Anda
    if (typeof openMiniGame === "function") {
      openMiniGame(topic);
    } else {
      console.log(`🎮 Would open mini game: ${topic}`);
      // Fallback
      if (typeof showPirateAlert === "function") {
        showPirateAlert({
          emoji: "🎮",
          title: `Memulai ${topic}`,
          message: `Game ${topic} akan dimulai...`,
          showCancel: false,
          confirmText: "Lanjutkan",
        });
      } else {
        alert(`Membuka game: ${topic}`);
      }
    }
  }
}

// GANTI refreshPuzzleMenu dengan versi SIMPLE:
function refreshPuzzleMenu() {
  console.log("🔓 Refreshing Puzzle Chamber after game completion...");
  
  // Cegah refresh bersamaan
  if (window._puzzleMenuRefreshing) {
    console.log("⏸️ Refresh already in progress, skipping...");
    return;
  }
  
  window._puzzleMenuRefreshing = true;
  
  // Simpan apakah menu sedang terbuka
  const puzzleMenu = document.getElementById("puzzleMenu");
  const wasOpen = puzzleMenu && puzzleMenu.style.display === "flex";
  
  try {
    // Hapus menu lama
    if (puzzleMenu) {
      puzzleMenu.remove();
    }
    
    // Buat menu baru dengan progress terbaru
    createPuzzleMenuHTML();
    
    // Setup event listeners
    setupMenuEventListeners();
    
    // Jika sebelumnya terbuka, buka kembali
    if (wasOpen) {
      setTimeout(() => {
        const newMenu = document.getElementById("puzzleMenu");
        if (newMenu) {
          newMenu.style.display = "flex";
          console.log("🧩 Puzzle Menu reopened after refresh");
        }
      }, 50);
    }
    
    console.log("✅ Puzzle Chamber updated with new unlocked games");
  } catch (error) {
    console.error("❌ Error refreshing puzzle menu:", error);
  } finally {
    // Reset flag setelah delay
    setTimeout(() => {
      window._puzzleMenuRefreshing = false;
    }, 300);
  }
}

// HAPUS fungsi setupProgressWatcher(), startProgressMonitor(), dan setupLocalStorageMonitor()
// GANTI dengan fungsi yang lebih sederhana:
function setupGameCompletionListener() {
  console.log("🎮 Setting up game completion listener...");
  
  // Simpan progress awal untuk deteksi perubahan
  window._lastGameProgress = JSON.stringify(window.islandGameProgress || {});
  
  // Override saveIslandGameProgress untuk deteksi
  const originalSaveProgress = window.saveIslandGameProgress;
  if (originalSaveProgress) {
    window.saveIslandGameProgress = function() {
      console.log("💾 Game progress saved, checking for changes...");
      
      const result = originalSaveProgress.apply(this, arguments);
      
      // Cek apakah ada perubahan dalam progress
      const currentProgress = JSON.stringify(window.islandGameProgress || {});
      const lastProgress = window._lastGameProgress;
      
      if (currentProgress !== lastProgress) {
        console.log("🔄 Game progress changed! Refreshing Puzzle Chamber...");
        window._lastGameProgress = currentProgress;
        
        // Debounce refresh
        clearTimeout(window._gameCompleteRefresh);
        window._gameCompleteRefresh = setTimeout(() => {
          refreshPuzzleMenu();
        }, 200);
      }
      
      return result;
    };
  }
}

// Monitor progress changes
function startProgressMonitor() {
  setInterval(() => {
    // Refresh menu jika ada perubahan progress
    refreshPuzzleMenu();
  }, 10000); // Check setiap 3 detik
}

// Integrasi dengan sistem yang ada
function integrateWithExistingSystem() {
  // Fallback functions jika tidak tersedia
  if (typeof showPirateAlert === "undefined") {
    window.showPirateAlert = function (options) {
      return new Promise((resolve) => {
        alert(options.title + "\n" + options.message);
        resolve(true);
      });
    };
  }

  if (typeof openMiniGame === "undefined") {
    window.openMiniGame = function (topic) {
      console.log(`Opening mini game: ${topic}`);
      alert(`Membuka game: ${topic}`);
    };
  }

  console.log("🔗 Puzzle Chamber integrated with existing system");
}


// GANTI fungsi initializePuzzleChamber dengan ini:
function initializePuzzleChamber() {
    console.log("🎮 Initializing Puzzle Chamber System...");
    if (window._puzzleChamberInitialized) {
        console.log("⚠️ Puzzle Chamber already initialized, skipping...");
        return;
    }
    // Inject styles
    injectPuzzleStyles();

    // Create HTML
    createPuzzleMenuHTML();

    // Setup event listeners
    setupMenuEventListeners();

    // Start progress monitor
    startProgressMonitor();

    // Integrasi dengan sistem existing
    integrateWithExistingSystem();

    window._puzzleChamberInitialized = true;

    console.log("✅ Puzzle Chamber system fully initialized");
}

// Auto-initialize
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(initializePuzzleChamber, 1000);
  });
} else {
  setTimeout(initializePuzzleChamber, 1000);
}

// Export functions untuk penggunaan global
window.showPuzzleMenu = showPuzzleMenu;
window.closePuzzleMenu = closePuzzleMenu;
window.startPuzzleGame = startPuzzleGame;
window.initializePuzzleChamber = initializePuzzleChamber;

