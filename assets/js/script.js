document.addEventListener("DOMContentLoaded", function () {
  const startBtn = document.getElementById("start-btn");
  const resetBtn = document.getElementById("reset-btn");
  const countdownEl = document.getElementById("countdown");
  const choicesForm = document.getElementById("choice-form");
  const timerSpan = document.getElementById("timer");
  const timerImg = document.getElementById("timer-img");
  const statusEl = document.getElementById("status");
  const resultBox = document.getElementById("result-box");
  const resultTitle = document.getElementById("result-title");
  const playerPickImg = document.getElementById("player-pick");
  const playerPickText = document.getElementById("player-pick-text");
  const computerPickImg = document.getElementById("computer-pick");
  const computerPickText = document.getElementById("computer-pick-text");
  const playerScoreEl = document.getElementById("player-score");
  const computerScoreEl = document.getElementById("computer-score");
  const mrEddyImg = document.getElementById("mr-eddy-img");
  const playerCard = document.getElementById("player-card");
  const computerCard = document.getElementById("computer-card");

  const choices = ["rock", "paper", "scissors"];
  let playerScore = 0;
  let computerScore = 0;
  let countdown;

  // === Highlight Scores ===
  function highlightScores(winner) {
    playerScoreEl.classList.remove("score-win", "score-lose");
    computerScoreEl.classList.remove("score-win", "score-lose");

    if (winner === "player") {
      playerScoreEl.classList.add("score-win");
      computerScoreEl.classList.add("score-lose");
    } else if (winner === "computer") {
      playerScoreEl.classList.add("score-lose");
      computerScoreEl.classList.add("score-win");
    }
  }

  // === Highlight Cards ===
  function highlightCards(winner) {
    playerCard.className = "card";
    computerCard.className = "card";

    if (winner === "player") {
      playerCard.classList.add("winner");
      computerCard.classList.add("loser");
    } else if (winner === "computer") {
      playerCard.classList.add("loser");
      computerCard.classList.add("winner");
    } else {
      playerCard.classList.add("draw");
      computerCard.classList.add("draw");
    }
  }

  // Start game button
  startBtn.addEventListener("click", function () {
    resultBox.classList.add("hidden");
    statusEl.textContent = "Get ready...";
    startBtn.disabled = true;

    countdownEl.classList.remove("hidden");
    choicesForm.classList.add("hidden");

    let timeLeft = 5;
    timerSpan.textContent = timeLeft;
    timerImg.src = `assets/images/timer_${timeLeft}.png`;

    countdown = setInterval(() => {
      timeLeft--;
      if (timeLeft > 0) {
        timerSpan.textContent = timeLeft;
        timerImg.src = `assets/images/timer_${timeLeft}.png`;
      } else {
        clearInterval(countdown);
        countdownEl.classList.add("hidden");
        choicesForm.classList.remove("hidden");
        statusEl.textContent = "Choose your move!";
        startBtn.disabled = false;
      }
    }, 1000);
  });

  // Player choice
  document.querySelectorAll("#choice-form .choice").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const playerChoice = btn.dataset.choice;
      const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

      let winner;
      if (playerChoice === computerChoice) {
        winner = "draw";
      } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
      ) {
        winner = "player";
        playerScore++;
      } else {
        winner = "computer";
        computerScore++;
      }

      playerScoreEl.textContent = playerScore;
      computerScoreEl.textContent = computerScore;

      mrEddyImg.src = `assets/images/mr_eddy_${computerChoice}.png`;

      playerPickImg.src = `assets/images/${playerChoice}.png`;
      playerPickText.textContent =
        playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1);

      computerPickImg.src = `assets/images/${computerChoice}.png`;
      computerPickText.textContent =
        computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

      if (winner === "player") {
        resultTitle.textContent = "You won!";
      } else if (winner === "computer") {
        resultTitle.textContent = "Mr. Eddy won!";
      } else {
        resultTitle.textContent = " It's a draw!";
      }

      // Efek Glow
      highlightScores(winner);
      highlightCards(winner);

      resultBox.classList.remove("hidden");
      statusEl.textContent = `Mr. Eddy chose: ${computerChoice}`;
    });
  });

  // Reset score
  resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = 0;
    computerScoreEl.textContent = 0;
    resultBox.classList.add("hidden");
    statusEl.textContent = "Mr. Eddy is ready!";
    mrEddyImg.src = "assets/images/mr_eddy_idle.png";

    // Hapus glow
    playerScoreEl.classList.remove("score-win", "score-lose");
    computerScoreEl.classList.remove("score-win", "score-lose");
    playerCard.className = "card";
    computerCard.className = "card";
  });
});
