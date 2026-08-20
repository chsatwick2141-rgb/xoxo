const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const scoreDraw = document.getElementById("scoreDraw");

let board = ["", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);

function handleCellClick(event) {

    const cell = event.target;
    const index = cell.dataset.index;

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;

    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    checkGame();
}

function checkGame() {

    let winningPattern = null;

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            winningPattern = pattern;
            break;
        }
    }

    if (winningPattern) {

        gameActive = false;

        winningPattern.forEach(index => {
            cells[index].classList.add("winner");
        });

        scores[currentPlayer]++;
        updateScore();

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        return;
    }

    if (!board.includes("")) {

        gameActive = false;
        scores.draw++;
        updateScore();

        statusText.textContent = "🤝 It's a Draw!";

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function restartGame() {

    board = ["", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o", "winner");
    });

    statusText.textContent = "Player X's Turn";
}

function updateScore() {

    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
}