function getComputerChoice () {
  const rand = Math.floor(Math.random()*3);
  if (rand === 0 ) {
    return "rock";
  }
  else if (rand === 1) {
    return "paper";
  }
  return "scissors";
}

function getHumanChoice () {
  return prompt ("Choose: rock, paper, or scissors").toLowerCase();
}

function playGame () {
  let humanScore = 0;
  let computerScore = 0;

  function playRound (humanChoice,computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("both r goobers" + humanChoice);
      return;
    }
    if (
      (humanChoice === "rock" && computerChoice === "scissors") || 
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      console.log("won");
      humanScore = humanScore + 1;
    }
    else {
      console.log("lost u absolute goober");
      computerScore = computerScore + 1;
    }
  }
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  if (humanScore > computerScore) {
    console.log("game won: " + humanScore + " > " + computerScore);
  }
  else if (humanScore < computerScore) {
    console.log("game lost cuh: " + humanScore + " < " + computerScore);
  }
  else {
    console.log("whole game is a tie: " + humanScore + " = " +computerScore);
  }
}
playGame();