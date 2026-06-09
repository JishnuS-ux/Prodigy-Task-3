let boardState = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;
let scores = { X: 0, O: 0, Draws: 0 };

const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('reset-btn');
const gameCard = document.getElementById('game-card');
const scoreXDisplay = document.getElementById('score-x');
const scoreODisplay = document.getElementById('score-o');
const scoreDrawsDisplay = document.getElementById('score-draws');

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (boardState[clickedCellIndex] !== "" || !isGameActive) return;

    boardState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());

    checkResult();
}

function triggerVictoryCelebration() {
    gameCard.classList.add('winner-shake');
    
    const particleColors = currentPlayer === "X" ? ["#ffffff", "#94a3b8"] : ["#10b981", "#059669"];
    
    confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: particleColors,
        disableForcedScroll: true
    });
}

function checkResult() {
    let roundWon = false;
    let winningCombo = [];

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (boardState[a] === "" || boardState[b] === "" || boardState[c] === "") continue;
        
        if (boardState[a] === boardState[b] && boardState[b] === boardState[c]) {
            roundWon = true;
            winningCombo = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        statusDisplay.textContent = `Player ${currentPlayer} Wins!`;
        scores[currentPlayer]++;
        updateScoreboard();
        
        cells.forEach(cell => cell.classList.add('won'));
        winningCombo.forEach(index => {
            cells[index].classList.remove('won');
            cells[index].classList.add('won', currentPlayer.toLowerCase());
        });
        
        triggerVictoryCelebration();
        isGameActive = false;
        return;
    }

    if (!boardState.includes("")) {
        statusDisplay.textContent = "Match Settled in a Draw!";
        scores.Draws++;
        updateScoreboard();
        isGameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateScoreboard() {
    scoreXDisplay.textContent = scores.X;
    scoreODisplay.textContent = scores.O;
    scoreDrawsDisplay.textContent = scores.Draws;
}

function resetGame() {
    boardState = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    isGameActive = true;
    statusDisplay.textContent = "Player X's Turn";
    gameCard.classList.remove('winner-shake');
    
    cells.forEach(cell => {
        cell.textContent = "";
        cell.className = "cell";
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);