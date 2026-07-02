console.log("Hello World!");

let humanScore = 0;
let computerScore = 0;

const wins = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
};

function getComputerChoice() {
    const values = ['rock', 'paper', 'scissors'];
    return values[Math.floor(Math.random() * values.length)];
}

function getHumanChoice() {
    const inputs = prompt('input your choice');
    return inputs ? inputs.toLowerCase() : '';
}

function playRound() {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    console.log(`Your Choice: ${humanChoice}`);
    console.log(`Computer Choice: ${computerChoice}`);

    if (humanChoice === computerChoice) {
        return "It's a tie.";
    }

    if (wins[humanChoice] === computerChoice) {
        humanScore++;
        return 'You win.'
    } else {
        computerScore++;
        return 'You lose.'
    }
}

console.log(playRound());

console.log(`Final Scores -> You: ${humanScore} | Computer: ${computerScore}`);