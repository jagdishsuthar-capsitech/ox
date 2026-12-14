let board = Array(9).fill("");
let current = "X";
let mode = "two";
let gameOver = false;
let restartTimer = null;

let scores = {
  X: 0,
  O: 0,
  draw: 0,
};

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

function drawBoard() {
  boardElement.innerHTML = "";

  board.forEach((value, i) => {
    const cell = document.createElement("button");

    cell.className = "cell " + value.toLowerCase();
    cell.textContent = value;
    cell.disabled = !!value || gameOver;

    cell.onclick = () => play(i);

    boardElement.appendChild(cell);
  });
}

function setMode(value) {
  clearTimeout(restartTimer);

  mode = value;

  document.getElementById("two").classList.toggle("active", value === "two");

  document
    .getElementById("computer")
    .classList.toggle("active", value === "computer");

  document.getElementById("nameO").textContent =
    value === "two" ? "Player O" : "Computer";

  restart();
}

document.getElementById("two").onclick = () => setMode("two");
document.getElementById("computer").onclick = () => setMode("computer");

function play(i) {
  if (board[i] || gameOver) return;

  if (mode === "computer" && current === "O") return;

  board[i] = current;

  if (checkResult()) return;

  current = current === "X" ? "O" : "X";

  updateStatus();
  drawBoard();

  if (mode === "computer" && current === "O") {
    statusElement.textContent = "🤖 Computer thinking...";

    setTimeout(() => {
      if (!gameOver && mode === "computer") {
        computerMove();
      }
    }, 350);
  }
}

function checkWinner(b) {
  for (const line of wins) {
    const [a, c, d] = line;

    if (b[a] && b[a] === b[c] && b[a] === b[d]) {
      return { winner: b[a], line };
    }
  }

  return null;
}

function checkResult() {
  const result = checkWinner(board);

  if (result) {
    gameOver = true;
    scores[result.winner]++;
    updateScores();

    statusElement.textContent =
      result.winner === "X"
        ? "🎉 Player X Wins!"
        : mode === "computer"
          ? "🤖 Computer Wins!"
          : "🎉 Player O Wins!";

    drawBoard();

    result.line.forEach((i) => {
      boardElement.children[i].classList.add("win");
    });

    autoRestart();
    return true;
  }

  if (board.every(Boolean)) {
    gameOver = true;
    scores.draw++;
    updateScores();

    statusElement.textContent = "🤝 It's a Draw!";

    drawBoard();

    autoRestart();
    return true;
  }

  return false;
}

// AUTOMATIC RESTART AFTER 2 SECONDS
function autoRestart() {
  clearTimeout(restartTimer);

  restartTimer = setTimeout(() => {
    restart();
  }, 2000);
}

// VERY HARD AI - MINIMAX
function minimax(b, depth, isMax) {
  const result = checkWinner(b);

  if (result?.winner === "O") return 10 - depth;
  if (result?.winner === "X") return depth - 10;
  if (b.every(Boolean)) return 0;

  if (isMax) {
    let best = -Infinity;

    for (let i = 0; i < 9; i++) {
      if (!b[i]) {
        b[i] = "O";
        best = Math.max(best, minimax(b, depth + 1, false));
        b[i] = "";
      }
    }

    return best;
  } else {
    let best = Infinity;

    for (let i = 0; i < 9; i++) {
      if (!b[i]) {
        b[i] = "X";
        best = Math.min(best, minimax(b, depth + 1, true));
        b[i] = "";
      }
    }

    return best;
  }
}

function computerMove() {
  if (gameOver || mode !== "computer") return;

  let bestScore = -Infinity;
  let bestMove = -1;

  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = "O";

      const score = minimax(board, 0, false);

      board[i] = "";

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  if (bestMove !== -1) {
    board[bestMove] = "O";
  }

  if (!checkResult()) {
    current = "X";
    updateStatus();
    drawBoard();
  }
}

function updateStatus() {
  statusElement.textContent =
    mode === "computer" ? "Your Turn (X)" : "Player " + current + "'s Turn";
}

function updateScores() {
  document.getElementById("scoreX").textContent = scores.X;
  document.getElementById("scoreO").textContent = scores.O;
  document.getElementById("draws").textContent = scores.draw;
}

function restart() {
  clearTimeout(restartTimer);

  board = Array(9).fill("");
  current = "X";
  gameOver = false;

  drawBoard();
  updateStatus();
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };

  updateScores();
  restart();
}

document.getElementById("restart").onclick = restart;
document.getElementById("reset").onclick = resetScores;

drawBoard();
