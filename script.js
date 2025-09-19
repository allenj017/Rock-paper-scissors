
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









 function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        div.textContent = `Draw. You both selected ${humanChoice}`;
    } else if (humanChoice == "Rock" && computerChoice == "Scissors") {
        div.textContent = "You win! Rock beats Scissors";
    } else if (humanChoice == "Paper" && computerChoice == "Rock") {
        div.textContent = "You win! Paper beats Rock.";
    } else if (humanChoice == "Scissors" && computerChoice == "Paper") {
        div.textContent = "You win! Scissors beats Paper";
    } else {
        div.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}





function playGame() {
    let humanScore = 0;
    let computerScore = 0;

   

}