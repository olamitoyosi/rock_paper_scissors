console.log("Hello World!");

function getComputerChoice(){
    return ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
}


function getHumanChoice(){
    let humanChoice = prompt("Enter rock, paper, or scissors");
    if (!humanChoice) return null;
    return humanChoice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playGame() {

    function playRound(computerChoice, humanChoice){
    if (humanChoice === computerChoice) {
        return "It is a Tie";
    }

    const wins = {
        rock: 'scissors',
        paper: 'rock',
        scissors: 'paper'
    };

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")

    ) { console.log("You Win");
        humanScore++;
    }

    else { console.log("You Lose");
        computerScore++;
    }

    console.log(`Score = ${humanScore} | ${computerScore}`);
    console.log("________________________");

}
}
if (humanScore > computerScore) {
        console.log("Game Over: You won the entire game! 🎉");
    } else if (computerScore > humanScore) {
        console.log("Game Over: The computer won the game. 🤖");
    }

    playGame()
