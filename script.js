// STORAGE
const STORAGE_KEY = "ticTacToeUltimate";

const defaultData = {
  playerX: "Player X",
  playerO: "Player O",
  difficulty: "hard",

  settings: {
    sound: true,
    animations: true,
    theme: "dark",
    restartDelay: 2,
  },

  scores: {
    X: 0,
    O: 0,
    draw: 0,
  },
};

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!saved || typeof saved !== "object")
      return structuredClone(defaultData);

    const validNumber = (value) =>
      Number.isSafeInteger(value) && value >= 0 ? value : 0;

    return {
      playerX:
        typeof saved.playerX === "string"
          ? saved.playerX.slice(0, 20)
          : defaultData.playerX,

      playerO:
        typeof saved.playerO === "string"
          ? saved.playerO.slice(0, 20)
          : defaultData.playerO,

      difficulty: ["easy", "medium", "hard"].includes(saved.difficulty)
        ? saved.difficulty
        : "hard",

      settings: {
        sound: saved.settings?.sound !== false,
        animations: saved.settings?.animations !== false,
        theme: saved.settings?.theme === "light" ? "light" : "dark",
        restartDelay: Number.isFinite(saved.settings?.restartDelay)
          ? Math.max(0, Math.min(10, saved.settings.restartDelay))
          : 2,
      },

      scores: {
        X: validNumber(saved.scores?.X),
        O: validNumber(saved.scores?.O),
        draw: validNumber(saved.scores?.draw),
      },
    };
  } catch (error) {
    console.warn("Could not load saved game data:", error);
    return structuredClone(defaultData);
  }
}

let savedData = loadData();

let board = Array(9).fill("");
let current = "X";
let mode = "two";
let gameOver = false;
let computerThinking = false;
let restartTimer = null;
let computerTimer = null;
let gameId = 0;
let scores = { ...savedData.scores };
let settings = { ...savedData.settings };
let playerNames = {
  X: savedData.playerX,
  O: savedData.playerO,
};

let audioContext = null;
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

// DOM ELEMENTS
const $ = (id) => document.getElementById(id);

const boardElement = $("board");
const statusElement = $("status");
const playerXInput = $("playerX");
const playerOInput = $("playerO");
const difficultySelect = $("difficulty");
const settingsPanel = $("settingsPanel");

// ========================================
// SAVE DATA
// ========================================

function saveData() {
  const data = {
    playerX: playerNames.X,
    playerO: playerNames.O,
    difficulty: difficultySelect.value,
    settings,
    scores,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Could not save game data:", error);
  }
}

// PLAYER NAMES
function getName(player) {
  if (player === "O" && mode === "computer") {
    return "Computer";
  }
  return playerNames[player];
}

function updatePlayerNames() {
  playerNames.X = playerXInput.value.trim().slice(0, 20) || "Player X";
  playerNames.O = playerOInput.value.trim().slice(0, 20) || "Player O";
  $("nameX").textContent = playerNames.X;
  $("nameO").textContent = getName("O");
  $("statsXName").textContent = playerNames.X + " Wins";
  $("statsOName").textContent = getName("O") + " Wins";
  updateStatus();
  saveData();
}

playerXInput.value = playerNames.X;
playerOInput.value = playerNames.O;
playerXInput.addEventListener("input", updatePlayerNames);
playerOInput.addEventListener("input", updatePlayerNames);

// SOUND EFFECTS
function playSound(type) {
  if (!settings.sound) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioContext) audioContext = new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    const sounds = {
      click: { frequency: 450, duration: 0.08 },
      win: { frequency: 700, duration: 0.25 },
      draw: { frequency: 280, duration: 0.2 },
    };

    const sound = sounds[type] || sounds.click;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(
      sound.frequency,
      audioContext.currentTime,
    );
    gain.gain.setValueAtTime(0.15, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + sound.duration,
    );
    oscillator.start();
    oscillator.stop(audioContext.currentTime + sound.duration);
  } catch (error) {
    console.warn("Sound playback unavailable:", error);
  }
}

// SETTINGS
function applySettings() {
  document.body.classList.toggle("light-theme", settings.theme === "light");
  document.body.classList.toggle("no-animations", !settings.animations);

  $("soundToggle").checked = settings.sound;
  $("animationToggle").checked = settings.animations;
  $("themeSelect").value = settings.theme;
  $("restartDelay").value = settings.restartDelay;
  $("delayValue").textContent = settings.restartDelay + " seconds";
}

function updateSetting(key, value) {
  settings[key] = value;
  applySettings();
  saveData();
}

$("settingsToggle").addEventListener("click", () => {
  settingsPanel.classList.toggle("hidden");
});

$("closeSettings").addEventListener("click", () => {
  settingsPanel.classList.add("hidden");
});

$("soundToggle").addEventListener("change", (event) => {
  updateSetting("sound", event.target.checked);
});

$("animationToggle").addEventListener("change", (event) => {
  updateSetting("animations", event.target.checked);
});

$("themeSelect").addEventListener("change", (event) => {
  updateSetting("theme", event.target.value);
});

$("restartDelay").addEventListener("input", (event) => {
  updateSetting("restartDelay", Number(event.target.value));
});

applySettings();

// GAME MODE
function setMode(value) {
  mode = value;

  $("two").classList.toggle("active", value === "two");
  $("computer").classList.toggle("active", value === "computer");
  $("playerOField").classList.toggle("hidden", value === "computer");
  $("difficultySection").classList.toggle("hidden", value !== "computer");
  $("nameO").textContent = getName("O");
  $("statsOName").textContent = getName("O") + " Wins";
  restart();
}
$("two").addEventListener("click", () => setMode("two"));
$("computer").addEventListener("click", () => setMode("computer"));
difficultySelect.value = savedData.difficulty;
difficultySelect.addEventListener("change", () => {
  saveData();
  restart();
});

// DRAW BOARD
function drawBoard(winningLine = []) {
  boardElement.innerHTML = "";

  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = "cell " + value.toLowerCase();
    cell.textContent = value;
    cell.disabled = Boolean(value) || gameOver || computerThinking;
    cell.setAttribute(
      "aria-label",
      value ? `Cell ${index + 1}: ${value}` : `Empty cell ${index + 1}`,
    );
    if (winningLine.includes(index)) {
      cell.classList.add("win");
    }
    cell.addEventListener("click", () => {
      play(index);
    });
    boardElement.appendChild(cell);
  });
}

// UPDATE STATUS
function updateStatus() {
  if (gameOver) return;

  statusElement.textContent =
    mode === "computer"
      ? computerThinking
        ? "🤖 Computer thinking..."
        : "🎮 Your Turn (X)"
      : `${getName(current)}'s Turn (${current})`;
}

// PLAYER MOVE
function play(index) {
  if (
    gameOver ||
    computerThinking ||
    board[index] ||
    (mode === "computer" && current === "O")
  ) {
    return;
  }
  board[index] = current;
  playSound("click");
  if (checkResult()) return;
  current = current === "X" ? "O" : "X";
  if (mode === "computer" && current === "O") {
    computerThinking = true;
    updateStatus();
    drawBoard();
    const thisGame = gameId;
    computerTimer = setTimeout(() => {
      if (thisGame !== gameId || gameOver || mode !== "computer") {
        return;
      }
      computerThinking = false;
      computerMove();
    }, 450);
    return;
  }
  updateStatus();
  drawBoard();
}

// CHECK WINNER
function checkWinner(b) {
  for (const line of wins) {
    const [a, c, d] = line;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) {
      return {
        winner: b[a],
        line,
      };
    }
  }
  return null;
}

// CHECK GAME RESULT
function checkResult() {
  const result = checkWinner(board);

  if (result) {
    gameOver = true;
    scores[result.winner]++;
    saveData();
    updateScores();
    const winnerName = getName(result.winner);
    statusElement.textContent = `🏆 ${winnerName} Wins!`;
    drawBoard(result.line);
    playSound("win");
    autoRestart();
    return true;
  }

  if (board.every(Boolean)) {
    gameOver = true;
    scores.draw++;
    saveData();
    updateScores();
    statusElement.textContent = "🤝 It's a Draw!";
    drawBoard();
    playSound("draw");
    autoRestart();
    return true;
  }

  return false;
}

// EASY AI
function getEasyMove() {
  const emptyCells = board
    .map((value, index) => (value === "" ? index : -1))
    .filter((index) => index !== -1);
  if (!emptyCells.length) return -1;
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

// MEDIUM AI
function findImmediateMove(player) {
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = player;
      const result = checkWinner(board);
      board[i] = "";
      if (result) {
        return i;
      }
    }
  }

  return -1;
}

function getMediumMove() {
  // First, try to win.
  const winningMove = findImmediateMove("O");

  if (winningMove !== -1) return winningMove;

  // Otherwise, block the opponent.
  const blockingMove = findImmediateMove("X");
  if (blockingMove !== -1) return blockingMove;

  // Prefer the center.
  if (!board[4]) return 4;

  // Prefer corners.
  const corners = [0, 2, 6, 8].filter((index) => !board[index]);
  if (corners.length) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  return getEasyMove();
}

// HARD AI - MINIMAX
function minimax(b, depth, isMax) {
  const result = checkWinner(b);
  if (result?.winner === "O") {
    return 10 - depth;
  }
  if (result?.winner === "X") {
    return depth - 10;
  }
  if (b.every(Boolean)) {
    return 0;
  }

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

function getHardMove() {
  let bestScore = -Infinity;
  let bestMoves = [];

  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = "O";
      const score = minimax(board, 0, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        bestMoves = [i];
      } else if (score === bestScore) {
        bestMoves.push(i);
      }
    }
  }
  if (!bestMoves.length) return -1;
  // Randomize equally good moves.
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

// COMPUTER MOVE
function computerMove() {
  if (gameOver || mode !== "computer") return;
  const difficulty = difficultySelect.value;

  let move;
  if (difficulty === "easy") {
    move = getEasyMove();
  } else if (difficulty === "medium") {
    move = getMediumMove();
  } else {
    move = getHardMove();
  }

  if (move !== -1) {
    board[move] = "O";
    playSound("click");
  }

  if (!checkResult()) {
    current = "X";
    updateStatus();
    drawBoard();
  }
}

// AUTOMATIC RESTART
function autoRestart() {
  clearTimeout(restartTimer);
  const thisGame = gameId;
  restartTimer = setTimeout(() => {
    if (thisGame === gameId) {
      restart();
    }
  }, settings.restartDelay * 1000);
}

// UPDATE SCORES
function updateScores() {
  $("scoreX").textContent = scores.X;
  $("scoreO").textContent = scores.O;
  $("draws").textContent = scores.draw;

  updateStatistics();
}

// ADVANCED STATISTICS
function updateStatistics() {
  const total = scores.X + scores.O + scores.draw;

  const percentage = (value) => {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  };

  $("totalMatches").textContent = total;
  $("winsX").textContent = scores.X;
  $("winsO").textContent = scores.O;
  $("rateX").textContent = percentage(scores.X) + "% Win Rate";
  $("rateO").textContent = percentage(scores.O) + "% Win Rate";
  $("drawRate").textContent = percentage(scores.draw) + "%";
}

// RESTART GAME
function restart() {
  gameId++;
  clearTimeout(restartTimer);
  clearTimeout(computerTimer);
  restartTimer = null;
  computerTimer = null;
  board = Array(9).fill("");
  current = "X";
  gameOver = false;
  computerThinking = false;

  updateStatus();
  drawBoard();
}

// RESET SCORES
function resetScores() {
  const confirmed = confirm(
    "Are you sure you want to reset all scores and statistics?",
  );

  if (!confirmed) return;
  scores = { X: 0, O: 0, draw: 0 };

  saveData();
  updateScores();
  restart();
}

// BUTTON EVENTS
$("restart").addEventListener("click", () => {
  playSound("click");
  restart();
});

$("reset").addEventListener("click", resetScores);

// INITIALIZE GAME
function initializeGame() {
  updatePlayerNames();
  updateScores();
  applySettings();
  setMode("two");
  saveData();
}

initializeGame();
