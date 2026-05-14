// Game Variables
let coinBalance = 1000;
let totalSpins = 0;
let totalWinnings = 0;
let biggestWin = 0;
const spinCost = 10;
const symbols = ['🍒', '🍎', '🍊', '⭐', '💎', '🔔'];

// DOM Elements
const spinButton = document.getElementById('spinButton');
const coinBalanceDisplay = document.getElementById('coinBalance');
const resultMessage = document.getElementById('resultMessage');
const winAmount = document.getElementById('winAmount');
const reel1 = document.getElementById('reel1');
const reel2 = document.getElementById('reel2');
const reel3 = document.getElementById('reel3');
const spinCostMessage = document.getElementById('spinCostMessage');
const totalSpinsDisplay = document.getElementById('totalSpins');
const totalWinningsDisplay = document.getElementById('totalWinnings');
const biggestWinDisplay = document.getElementById('biggestWin');
const resetButton = document.getElementById('resetButton');

// Event Listeners
spinButton.addEventListener('click', spinReels);
resetButton.addEventListener('click', resetGame);

// Web Audio API for sound effects
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = 'sine') {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playSpinSound() {
    playSound(800, 0.1);
    setTimeout(() => playSound(900, 0.1), 100);
    setTimeout(() => playSound(1000, 0.1), 200);
}

function playWinSound() {
    playSound(800, 0.2, 'square');
    setTimeout(() => playSound(1000, 0.2, 'square'), 150);
    setTimeout(() => playSound(1200, 0.3, 'square'), 300);
}

function playLoseSound() {
    playSound(300, 0.3);
}

function spinReels() {
    // Check if player has enough coins
    if (coinBalance < spinCost) {
        resultMessage.textContent = '❌ Not enough coins! Buy more coins.';
        spinCostMessage.textContent = `You need ${spinCost} coins to spin.`;
        playLoseSound();
        return;
    }

    // Deduct coins
    coinBalance -= spinCost;
    totalSpins++;
    updateDisplay();

    // Disable spin button during spin
    spinButton.disabled = true;

    // Play spin sound
    playSpinSound();

    // Add spinning animation
    reel1.classList.add('spinning');
    reel2.classList.add('spinning');
    reel3.classList.add('spinning');

    // Simulate spinning (1.5 seconds)
    setTimeout(() => {
        // Get random symbols
        const result1 = symbols[Math.floor(Math.random() * symbols.length)];
        const result2 = symbols[Math.floor(Math.random() * symbols.length)];
        const result3 = symbols[Math.floor(Math.random() * symbols.length)];

        // Update reel displays
        reel1.textContent = result1;
        reel2.textContent = result2;
        reel3.textContent = result3;

        // Remove spinning animation
        reel1.classList.remove('spinning');
        reel2.classList.remove('spinning');
        reel3.classList.remove('spinning');

        // Check for win
        const winAmount_value = checkWin(result1, result2, result3);

        if (winAmount_value > 0) {
            coinBalance += winAmount_value;
            totalWinnings += winAmount_value;
            if (winAmount_value > biggestWin) {
                biggestWin = winAmount_value;
            }
            resultMessage.textContent = '🎉 YOU WIN! 🎉';
            winAmount.textContent = `+${winAmount_value} coins!`;
            playWinSound();
        } else {
            resultMessage.textContent = '😢 No match. Try again!';
            winAmount.textContent = '';
            playLoseSound();
        }

        // Update display
        updateDisplay();

        // Re-enable spin button
        spinButton.disabled = false;
    }, 1500);

    spinCostMessage.textContent = '';
}

function checkWin(reel1, reel2, reel3) {
    // All three match - Big win
    if (reel1 === reel2 && reel2 === reel3) {
        if (reel1 === '💎') return 500; // Jackpot!
        if (reel1 === '⭐') return 250;
        return 100;
    }

    // Two match - Small win
    if (reel1 === reel2 || reel2 === reel3 || reel1 === reel3) {
        return 25;
    }

    // No match
    return 0;
}

function updateDisplay() {
    coinBalanceDisplay.textContent = coinBalance;
    totalSpinsDisplay.textContent = totalSpins;
    totalWinningsDisplay.textContent = totalWinnings;
    biggestWinDisplay.textContent = biggestWin;
}

function buyCoins(amount) {
    coinBalance += amount;
    updateDisplay();
    playWinSound();
    alert(`✅ Successfully purchased +${amount} coins!\nNew balance: ${coinBalance} coins`);
}

function resetGame() {
    if (confirm('Are you sure you want to reset the game?')) {
        coinBalance = 1000;
        totalSpins = 0;
        totalWinnings = 0;
        biggestWin = 0;
        reel1.textContent = '🍒';
        reel2.textContent = '🍒';
        reel3.textContent = '🍒';
        resultMessage.textContent = 'Game reset! Ready to spin?';
        winAmount.textContent = '';
        spinCostMessage.textContent = '';
        spinButton.disabled = false;
        updateDisplay();
        playWinSound();
    }
}

// Initialize display on page load
updateDisplay();
