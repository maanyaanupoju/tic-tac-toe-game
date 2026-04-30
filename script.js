const setupScreen = document.getElementById('setup-screen');
const gameScreen = document.getElementById('game-screen');
const startGameBtn = document.getElementById('start-game');
const playerXInput = document.getElementById('player-x-name');
const playerOInput = document.getElementById('player-o-name');

const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetButton = document.getElementById('reset');
const historyList = document.getElementById('history-list');
const returnHomeBtn = document.getElementById('return-home');

let board = ['', '', '', '', '', '', '', '', ''];
const PLAYER_X = 'X';
const PLAYER_O = 'O';

let playerXName = 'Player X';
let playerOName = 'Player O';
let currentPlayer = PLAYER_X;
let gameActive = true;
let gameHistory = [];

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function initializeGame() {
    startGameBtn.addEventListener('click', startGame);
    cells.forEach(cell => cell.addEventListener('click', cellClicked));
    resetButton.addEventListener('click', resetBoard);
    returnHomeBtn.addEventListener('click', returnHome);
}

function startGame() {
    const px = playerXInput.value.trim();
    const po = playerOInput.value.trim();
    
    if (px) playerXName = px;
    if (po) playerOName = po;
    
    setupScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    updateStatusText();
}

function cellClicked() {
    const cellIndex = this.getAttribute('data-index');

    if (board[cellIndex] !== '' || !gameActive) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

function updateCell(cell, index) {
    board[index] = currentPlayer;
    const span = document.createElement('span');
    span.textContent = currentPlayer;
    span.classList.add(currentPlayer === PLAYER_X ? 'player-x' : 'player-o');
    cell.appendChild(span);
    cell.classList.add('occupied');
}

function getCurrentPlayerName() {
    return currentPlayer === PLAYER_X ? playerXName : playerOName;
}

function updateStatusText() {
    const name = getCurrentPlayerName();
    statusText.textContent = `${name}'s Turn`;
    statusText.style.color = currentPlayer === PLAYER_X ? '#1e90ff' : '#00ced1';
}

function checkWinner() {
    let roundWon = false;
    let winningCells = [];

    for (let i = 0; i < winConditions.length; i++) {
        const condition = winConditions[i];
        const cellA = board[condition[0]];
        const cellB = board[condition[1]];
        const cellC = board[condition[2]];

        if (cellA === '' || cellB === '' || cellC === '') continue;

        if (cellA === cellB && cellB === cellC) {
            roundWon = true;
            winningCells = condition;
            break;
        }
    }

    if (roundWon) {
        const winnerName = getCurrentPlayerName();
        statusText.textContent = `${winnerName} Wins!`;
        gameActive = false;
        triggerWinAnimation(winningCells);
        addHistory(winnerName);
        return;
    }

    if (!board.includes('')) {
        statusText.textContent = "It's a Draw!";
        statusText.style.color = '#8da1b5';
        gameActive = false;
        addHistory("Draw");
        return;
    }

    currentPlayer = currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
    updateStatusText();
}

function triggerWinAnimation(winningCells) {
    statusText.style.transform = 'scale(1.2)';
    statusText.style.transition = 'transform 0.3s ease';
    setTimeout(() => {
        statusText.style.transform = 'scale(1)';
    }, 300);

    winningCells.forEach(index => {
        const cell = cells[index];
        const color = currentPlayer === PLAYER_X ? '#cce5ff' : '#ccf5f5';
        cell.style.background = color;
        cell.style.transform = 'scale(1.1)';
        cell.style.zIndex = '1';
    });
}

function addHistory(winner) {
    let resultText = '';
    if (winner === "Draw") {
        resultText = `<span style="color: #8da1b5; font-weight: bold;">Draw</span> between ${playerXName} & ${playerOName}`;
    } else {
        const symbolStr = winner === playerXName ? 'X' : 'O';
        const pClass = symbolStr === 'X' ? 'player-x' : 'player-o';
        const loserName = symbolStr === 'X' ? playerOName : playerXName;
        resultText = `<span class="${pClass}">Winner: ${winner}</span> (against ${loserName})`;
    }
    
    gameHistory.unshift(resultText); // Add latest to the top
    renderHistory();
}

function renderHistory() {
    if (gameHistory.length === 0) return;
    
    historyList.innerHTML = '';
    gameHistory.forEach(historyStr => {
        const li = document.createElement('li');
        li.innerHTML = historyStr;
        historyList.appendChild(li);
    });
}

function resetBoard() {
    currentPlayer = PLAYER_X; // Reset to Player X for new game
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    updateStatusText();

    cells.forEach(cell => {
        cell.innerHTML = '';
        cell.classList.remove('occupied');
        cell.style.background = '';
        cell.style.transform = '';
        cell.style.zIndex = '';
    });
}

function returnHome() {
    setupScreen.classList.remove('hidden');
    gameScreen.classList.add('hidden');
    // Allow users to re-enter names
    playerXInput.value = '';
    playerOInput.value = '';
    resetBoard();
}

initializeGame();
