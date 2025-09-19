// Game Variables
let gameRunning = false;
let score = 0;
let jack = document.getElementById('jack');
let gameContainer = document.querySelector('.game-container');
let scoreElement = document.getElementById('scoreValue');
let gameOverScreen = document.getElementById('gameOver');
let startScreen = document.getElementById('startScreen');
let finalScoreElement = document.getElementById('finalScore');
let isJumping = false;
let gameSpeed = 3000; // Tốc độ ban đầu của Sol (3 giây)
let sols = [];
let animationFrame;

// Game Configuration
const GAME_CONFIG = {
    initialSpeed: 3000,
    speedIncrement: 200,
    minSpeed: 1500,
    jumpDuration: 500,
    jumpHeight: 200,
    scoreToSpeedUp: 5,
    solCreateDelay: 2000
};

// Utility Functions
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
           (window.innerWidth <= 768);
}

function getRandomInterval(min, max) {
    return Math.random() * (max - min) + min;
}

// Game Management Functions
function startGame() {
    startScreen.style.display = 'none';
    gameRunning = true;
    score = 0;
    scoreElement.textContent = score;
    gameSpeed = GAME_CONFIG.initialSpeed;
    
    // Tạo Sol đầu tiên sau delay
    setTimeout(() => {
        if (gameRunning) {
            createSol();
        }
    }, GAME_CONFIG.solCreateDelay);
    
    gameLoop();
}

function createSol() {
    if (!gameRunning) return;
    
    let sol = document.createElement('div');
    sol.className = 'sol';
    sol.style.animationDuration = (gameSpeed / 1000) + 's';
    
    // Thêm ảnh Sol với fallback
    sol.innerHTML = '<img src="images/sol.webp" alt="Sol" class="character-img" onerror="this.style.display=\'none\'; this.parentNode.classList.add(\'fallback\');">';
    
    gameContainer.appendChild(sol);
    sols.push(sol);
    
    // Xóa Sol sau khi nó đi qua màn hình và tăng điểm
    setTimeout(() => {
        if (sol.parentNode && gameRunning) {
            sol.parentNode.removeChild(sol);
            sols = sols.filter(s => s !== sol);
            updateScore(); // Tăng điểm khi Sol biến mất (Jack đã vượt qua)
        }
    }, gameSpeed + 500);
    
    // Lên lịch tạo Sol tiếp theo
    setTimeout(() => {
        if (gameRunning) {
            createSol();
        }
    }, gameSpeed);
}

function updateScore() {
    score++;
    scoreElement.textContent = score;
    
    // Tăng tốc độ game theo điểm
    if (score % GAME_CONFIG.scoreToSpeedUp === 0) {
        gameSpeed = Math.max(GAME_CONFIG.minSpeed, gameSpeed - GAME_CONFIG.speedIncrement);
        console.log(`Speed increased! New speed: ${gameSpeed}ms`);
    }
}

// Character Actions
function jump() {
    if (!gameRunning || isJumping) return;
    
    isJumping = true;
    jack.classList.add('jumping');
    
    // Thêm sound effect (có thể thêm audio sau)
    playJumpSound();
    
    setTimeout(() => {
        jack.classList.remove('jumping');
        isJumping = false;
    }, GAME_CONFIG.jumpDuration);
}

function playJumpSound() {
    // Placeholder cho sound effect
    // Có thể thêm audio element và play ở đây
    console.log('Jump sound played!');
}

// Collision Detection
function checkCollision() {
    let jackRect = jack.getBoundingClientRect();
    
    sols.forEach(sol => {
        let solRect = sol.getBoundingClientRect();
        
        // Kiểm tra va chạm với padding để chính xác hơn
        const padding = 5;
        if (jackRect.left + padding < solRect.right - padding &&
            jackRect.right - padding > solRect.left + padding &&
            jackRect.top + padding < solRect.bottom - padding &&
            jackRect.bottom - padding > solRect.top + padding) {
            gameOver();
        }
    });
}

// Game Loop
function gameLoop() {
    if (!gameRunning) return;
    
    checkCollision();
    animationFrame = requestAnimationFrame(gameLoop);
}

// Game Over Management
function gameOver() {
    gameRunning = false;
    cancelAnimationFrame(animationFrame);
    
    // Dừng tất cả animation của Sol
    sols.forEach(sol => {
        sol.style.animationPlayState = 'paused';
    });
    
    // Hiển thị điểm cuối
    finalScoreElement.textContent = score;
    gameOverScreen.style.display = 'block';
    
    // Lưu high score vào localStorage
    saveHighScore(score);
}

function restartGame() {
    gameOverScreen.style.display = 'none';
    
    // Xóa tất cả Sol
    sols.forEach(sol => {
        if (sol.parentNode) {
            sol.parentNode.removeChild(sol);
        }
    });
    sols = [];
    
    // Reset Jack
    jack.classList.remove('jumping');
    isJumping = false;
    
    // Bắt đầu game mới
    startGame();
}

// High Score Management
function saveHighScore(currentScore) {
    let highScore = localStorage.getItem('jackGameHighScore') || 0;
    if (currentScore > highScore) {
        localStorage.setItem('jackGameHighScore', currentScore);
        console.log(`New high score: ${currentScore}!`);
    }
}

function getHighScore() {
    return localStorage.getItem('jackGameHighScore') || 0;
}

// Event Listeners
function initializeEventListeners() {
    let spacePressed = false;
    let touchActive = false;
    
    // Keyboard controls
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space') {
            event.preventDefault();
            if (!spacePressed) {
                spacePressed = true;
                jump();
            }
        }
        
        // Debug keys (có thể xóa trong production)
        if (event.code === 'KeyR' && event.ctrlKey) {
            event.preventDefault();
            restartGame();
        }
    });
    
    document.addEventListener('keyup', function(event) {
        if (event.code === 'Space') {
            spacePressed = false;
        }
    });

    // Touch controls for mobile
    gameContainer.addEventListener('touchstart', function(event) {
        event.preventDefault();
        if (!touchActive) {
            touchActive = true;
            jump();
        }
    });
    
    gameContainer.addEventListener('touchend', function(event) {
        event.preventDefault();
        touchActive = false;
    });

    // Click controls for desktop (single click only)
    gameContainer.addEventListener('mousedown', function(event) {
        if (!isMobile()) {
            jump();
        }
    });

    // Prevent scroll on mobile
    document.addEventListener('touchmove', function(event) {
        event.preventDefault();
    }, { passive: false });
}

// Game Initialization
function initializeGame() {
    // Cập nhật hướng dẫn cho mobile
    if (isMobile()) {
        document.getElementById('controls').textContent = 'Chạm màn hình để nhảy';
    }
    
    // Hiển thị high score nếu có
    let highScore = getHighScore();
    if (highScore > 0) {
        console.log(`High Score: ${highScore}`);
    }
    
    // Khởi tạo event listeners
    initializeEventListeners();
    
    console.log('Game initialized successfully!');
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeGame);

// Export functions for global access (if needed)
window.startGame = startGame;
window.restartGame = restartGame;
