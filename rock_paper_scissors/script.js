console.log("Hello World!");
const rockBtn = document.querySelector('#rock');
const paperBtn = document.querySelector('#paper');
const scissorsBtn = document.querySelector('#scissors');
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

function playRound(humanChoice) {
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

const but = document.querySelector('button');
const div = document.createElement('div')
div.textContent = `PlayerScore: ${humanScore} - ComputerScore: ${computerScore}`;
document.body.append(div);
but.addEventListener('click', () => {
    const result = playRound();
    div.textContent = `PlayerScore: ${humanScore} - ComputerScore: ${computerScore}`;
    console.log(result);
});

// Helper function to update the screen after a choice is made
function handleButtonClick(choice) {
    const result = playRound(choice);
    div.textContent = `PlayerScore: ${humanScore} - ComputerScore: ${computerScore}`;
    console.log(result);
}

// Assign click listeners directly passing the choice string
rockBtn.addEventListener('click', () => handleButtonClick('rock'));
paperBtn.addEventListener('click', () => handleButtonClick('paper'));
scissorsBtn.addEventListener('click', () => handleButtonClick('scissors'));
