
function getComputerChoice (values = ["Rock", "Paper", "Scissors"]) {
    let index = Math.floor(Math.random() * values.length);

    return values[index];
}


function getHumanChoice () {
    let userInput = prompt("Enter your choice here: ");

    return userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
}


const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", function(e) {
        let playerChoice = e.target.textContent;
        

        playRound(playerChoice, getComputerChoice());
    })
})




const div = document.querySelector("#results");
const score = document.querySelector("#score");
let humanScore = 0;
let computerScore = 0;









 function playRound(humanChoice, computerChoice) {

    if (humanScore == 5) {
        score.textContent = "Congratulations! You have won!"
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore == 5) {
        score.textContent = "Try again! The computer has won"
        humanScore = 0;
        computerScore = 0;
    } else {
        if (humanChoice === computerChoice) {
            div.textContent = `Draw. You both selected ${humanChoice}`;
    }   else if (humanChoice == "Rock" && computerChoice == "Scissors") {
            humanScore += 1;
            div.textContent = "You win! Rock beats Scissors";
            score.textContent = `Player score: ${humanScore} vs Computer Score: ${computerScore}`;
    }   else if (humanChoice == "Paper" && computerChoice == "Rock") {
            div.textContent = "You win! Paper beats Rock.";
            humanScore += 1;
            score.textContent = `Player score: ${humanScore} vs Computer Score: ${computerScore}`;
    }   else if (humanChoice == "Scissors" && computerChoice == "Paper") {
            div.textContent = "You win! Scissors beats Paper";
            humanScore += 1;
            score.textContent = `Player score: ${humanScore} vs Computer Score: ${computerScore}`;
    }   else {
            div.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
            computerScore += 1;
            score.textContent = `Player score: ${humanScore} vs Computer Score: ${computerScore}`;
    }

    }




    
}

