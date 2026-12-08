let userScore = 0;
let compScore = 0;

const OPTIONS = ["rock", "paper", "scissor"];
const LABELS = {
  rock: "Rock",
  paper: "Paper",
  scissor: "Scissors",
};
const BEATS = {
  rock: "scissor",
  paper: "rock",
  scissor: "paper",
};

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset-btn");

const genCompChoice = () => {
  const randId = Math.floor(Math.random() * OPTIONS.length);
  return OPTIONS[randId];
};

const setMessage = (text, stateClass = "") => {
  msg.innerText = text;
  msg.classList.remove("msg-win", "msg-lose", "msg-draw");
  if (stateClass) {
    msg.classList.add(stateClass);
  }
};

const drawGame = (choice) => {
  setMessage(`It's a draw! Both chose ${LABELS[choice]}. Play again.`, "msg-draw");
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    setMessage(
      `You win! Your ${LABELS[userChoice]} beats Computer's ${LABELS[compChoice]}.`,
      "msg-win"
    );
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    setMessage(
      `You lose! Computer's ${LABELS[compChoice]} beats your ${LABELS[userChoice]}.`,
      "msg-lose"
    );
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame(userChoice);
  } else {
    const userWin = BEATS[userChoice] === compChoice;
    showWinner(userWin, userChoice, compChoice);
  }
};

const resetGame = () => {
  userScore = 0;
  compScore = 0;
  userScorePara.innerText = userScore;
  compScorePara.innerText = compScore;
  setMessage("Play your move");
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

resetBtn.addEventListener("click", resetGame);

