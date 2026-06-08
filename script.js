const boardElement = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let currentPlayer = 'X';
let gameActive = true;
// Array representation tracking matrix board states
let gameState = ["", "", "", "", "", "", "", "", ""];

// Winning indices matrix lookup table
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Block entry if space is taken or state execution is frozen
    if (gameState[clickedCellIndex] !== "" || !gameActive) return;

    // Update internal tracking structure & DOM view engine
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerText = currentPlayer;
    clickedCell.classList.add(currentPlayer);

    checkForWinOrTie();
}

function checkForWinOrTie() {
    let roundWon = false;

    // Evaluate current state values against winning patterns
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') continue;
        
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = `Player ${currentPlayer} Wins! 🎉`;
        statusText.style.color = currentPlayer === 'X' ? '#ef4444' : '#22c55e';
        gameActive = false;
        return;
    }

    // A tie occurs if no empty slots remain in current state track array
    let roundTie = !gameState.includes("");
    if (roundTie) {
        statusText.innerText = "It's a Draw! 🤝";
        statusText.style.color = '#94a3b8';
        gameActive = false;
        return;
    }

    // Toggle active player token
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.innerText = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
    currentPlayer = 'X';
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusText.innerText = "Player X's turn";
    statusText.style.color = '#38bdf8';
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('X', 'O');
    });
}

// Add event handlers to items
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);