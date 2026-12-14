# ⭕ Tic Tac Toe Ultimate

\<p align="center">
&#x20; A modern, responsive Tic Tac Toe game built using HTML, CSS, and JavaScript.
&#x20; \<br />
&#x20; Play with a friend or challenge an unbeatable AI powered by the Minimax algorithm.
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)" alt="HTML5" />
&#x20; \<img src="[https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)" alt="CSS3" />
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=black)" alt="JavaScript" />
&#x20; \<img src="[https://img.shields.io/badge/Responsive-Design-success](https://img.shields.io/badge/Responsive-Design-success)" alt="Responsive Design" />
&#x20; \<img src="[https://img.shields.io/badge/Version-1.0.0-purple](https://img.shields.io/badge/Version-1.0.0-purple)" alt="Version" />
\</p>

---

## 📖 About The Project

**Tic Tac Toe Ultimate** is a browser-based game that brings the classic Tic Tac Toe experience to a modern gaming interface.

The game offers two different playing modes:

- **2 Players:** Play against a friend on the same device.
- **Computer:** Challenge an intelligent computer opponent using the Minimax algorithm.

It includes score tracking, automatic restarts, winning animations, and a responsive design that works across different screen sizes.

## 🚀 Features

- 👥 **Two Player Mode** – Play against your friends.
- 🤖 **Computer Mode** – Challenge an intelligent AI opponent.
- 🧠 **Unbeatable AI** – Uses the Minimax algorithm for optimal moves.
- 🏆 **Scoreboard** – Tracks Player X, Player O, and draws.
- 🔄 **Automatic Restart** – Starts a new round automatically after 2 seconds when the game ends.
- 🎯 **Winning Highlight** – Highlights the winning combination.
- 📱 **Responsive Design** – Supports mobile, tablet, and desktop screens.
- 🎨 **Modern UI** – Beautiful gradients, smooth transitions, and gaming-inspired styling.
- 🔁 **Manual Restart** – Restart the current round anytime.
- 🧹 **Reset Scores** – Reset all scoreboard values.
- ⚡ **Lightweight** – No external libraries or frameworks required.

## 🖥️ Technologies Used

| Technology        | Purpose                                    |
| ----------------- | ------------------------------------------ |
| HTML5             | Game structure                             |
| CSS3              | Styling, animations, and responsive layout |
| JavaScript        | Game logic and interactions                |
| Minimax Algorithm | Intelligent computer opponent              |

## 📸 Screenshots

Add your actual game screenshots in the `screenshots` folder.

### Main Game

### Computer Mode

### Winning Screen

> Replace these image paths with your actual screenshots.

## 📂 Project Structure

```text
Tic-Tac-Toe/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
│
└── screenshots/
    ├── main-game.png
    ├── computer-mode.png
    └── winning-screen.png
```

## 💻 Getting Started

Follow these instructions to run the project locally.

### Requirements

- A modern web browser.
- Visual Studio Code (recommended).
- Git (optional).

### Installation

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd Tic-Tac-Toe
```

**3. Open the project in VS Code**

```bash
code .
```

**4. Run the game**

Open `index.html` directly in your browser.

Alternatively, install the Live Server extension in VS Code and select **Open with Live Server**.

## 🎮 How to Play

### 1. Two Player Mode

- Select **2 Players**.
- Player X starts first.
- Player O takes the next turn.
- Players take turns selecting empty cells.
- The first player to get three marks in a row, column, or diagonal wins.

### 2. Computer Mode

- Select **Computer**.
- You play as X.
- The computer plays as O.
- The AI calculates the best possible move using Minimax.
- The computer plays optimally and cannot be defeated.

### 3. Automatic Restart

- A winning message appears when a player wins.
- A draw message appears when all cells are filled without a winner.
- The result remains visible for 2 seconds.
- A new round starts automatically.
- Scores remain unchanged between rounds.

### 4. Score Management

- **Restart:** Starts a fresh round without changing scores.
- **Reset Scores:** Resets all scores to zero and starts a fresh round.

## 🧠 How the Minimax Algorithm Works

The computer opponent uses the **Minimax algorithm**, a recursive decision-making algorithm commonly used in two-player games.

It evaluates possible game outcomes and chooses the move that maximizes its own chances of winning while minimizing the opponent's chances.

### Algorithm Highlights

- Evaluates possible future moves.
- Identifies immediate winning opportunities.
- Blocks the opponent's winning opportunities.
- Considers possible game outcomes.
- Selects the optimal move.
- Guarantees at least a draw against perfect play.

### How It Evaluates Moves

| Outcome       |          Score |
| ------------- | -------------: |
| Computer wins | Positive score |
| Human wins    | Negative score |
| Draw          |              0 |

The algorithm also considers search depth to prefer faster wins and delay unavoidable losses.

## 📚 What I Learned

While developing this project, I gained practical experience with:

- HTML page structure and semantic elements.
- CSS Grid and Flexbox.
- Responsive web design.
- JavaScript DOM manipulation.
- Event handling and click events.
- Arrays, loops, and conditional statements.
- Game-state management.
- Recursive functions.
- Minimax algorithm implementation.
- Timers using `setTimeout()` and `clearTimeout()`.

## ⚙️ Requirements

- HTML5-compatible browser.
- CSS3 support.
- JavaScript enabled.

No additional libraries, frameworks, databases, or backend services are required.

The game can run offline once the project files are available.

## 🔮 Future Improvements

Possible future enhancements:

- [ ] Sound effects.
- [ ] Dark and light themes.
- [ ] Easy, Medium, and Hard difficulty levels.
- [ ] Online multiplayer.
- [ ] Game history.
- [ ] Custom player names.
- [ ] Local Storage for persistent scores.
- [ ] Player statistics and win percentages.
- [ ] Improved animations and visual effects.
- [ ] Keyboard navigation.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Open a Pull Request.

## 📌 Important Notes

- Keep `index.html`, `style.css`, and `script.js` in the same directory.
- Do not rename files without updating their references.
- Scores are stored in memory and reset when the page is refreshed.
- The computer AI uses optimal Minimax decision-making.
- The project does not require a backend or database.

## 👨‍💻 Author

**Jagdish**

Built with ❤️ using HTML, CSS, and JavaScript.

## 📄 License

This project is available for personal and educational use.

See the [LICENSE](LICENSE) file for licensing details.

---

\<p align="center">
&#x20; Made with ❤️ by Jagdish
&#x20; \<br />
&#x20; © 2026 Jagdish. All Rights Reserved.
\</p>
