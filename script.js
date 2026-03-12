const btnPaper = document.querySelector("#btn-paper");
const btnRock = document.querySelector("#btn-rock");
const btnScissors = document.querySelector("#btn-scissors");
const playerChoise = document.querySelector("#playerChoise");
const computer_Choise = document.querySelector("#computerChoise");
const resault = document.querySelector("#resault");
const round = document.querySelector("#round");
const finalRes = document.querySelector("#finalRes");
const restart = document.querySelector("#restart");

btnPaper.addEventListener("click", () => playRound("paper"));
btnRock.addEventListener("click", () => playRound("rock"));
btnScissors.addEventListener("click", () => playRound("scissors"));
// restart.addEventListener("click", playRound);

function getComputerChoice() {
  array = ["rock", "paper", "scissors"];
  for (let i = 0; i < array.length; i++) {
    let random = Math.round(Math.random(i) + 1);
    return array[random];
  }
}

let humanScore = 0;
let computerScore = 0;
let roundCount = 0;
function playRound(humanChoice) {
  if (roundCount >= 5) return;

  const computerChoice = getComputerChoice();
  roundCount++;

  playerChoise.textContent = `player choice: ${humanChoice}`;
  computer_Choise.textContent = `computer choice: ${computerChoice}`;
  round.textContent = `ROUND: ${roundCount}`;

  if (humanChoice === computerChoice) {
    resault.textContent = `it's a tie round`;
  } else if (
    (humanChoice == "rock" && computerChoice == "scissors") ||
    (humanChoice == "paper" && computerChoice == "rock") ||
    (humanChoice == "scissors" && computerChoice == "paper")
  ) {
    resault.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
    humanScore++;
  } else {
    resault.textContent = `computer WIN!`;
    computerScore++;
  }

  // outside the if/else so it runs every round
  if (roundCount === 5) {
    if (humanScore > computerScore) {
      finalRes.textContent = `you win the game! ${humanScore} to ${computerScore}`;
    } else if (computerScore > humanScore) {
      finalRes.textContent = `computer wins the game! ${computerScore} to ${humanScore}`;
    } else {
      finalRes.textContent = `its a tie!`;
    }
  }
}
