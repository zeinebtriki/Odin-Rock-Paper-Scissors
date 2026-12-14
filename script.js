let humanScore = 0;
let computerScore = 0;

const choiceButtons = document.querySelectorAll(".choice");

choiceButtons.forEach ((b)=> b.addEventListener('click' , playRound));

const humanScoreText = document.querySelector("#humanScore");
const computerScoreText = document.querySelector("#computerScore");
const currentResultText = document.querySelector("#current-result");

const resultsInfo = document.querySelector(".results-info");

function getComputerChoice () {
    let choice = Math.floor(Math.random()*3);

    if (choice < 1)
        return "rock";

    else if (choice < 2)
        return "paper";
    else
        return "scissors";
}


function playRound(e) {
    humanChoice = e.currentTarget.id;
    console.log('human choice : '+ humanChoice);
    computerChoice = getComputerChoice();
    console.log('compter choice : '+ computerChoice);
    let message;
    if (humanChoice == computerChoice){
        message = "Tie! You both picked " + humanChoice;
    }
    else{
        combination = humanChoice + " " + computerChoice;
        switch (combination){
            case "rock paper":
                message = "You lose! paper beats rock";
                break;
            case "rock scissors":
                message = "You win! rock beats scissors";
                break;
            case "paper rock":
                message = "You win! paper beats rock";
                break;
            case "paper scissors":
                message = "You lose! scissors beats paper";
                break;
            case "scissors rock":
                message = "You lose! rock beats scissors";
                break;
            case "scissors paper":
                message = "You win! scissors beats paper";
                break;
        }
    }

    updateResults(message);
}

function updateResults(message){

    humanScore += updateScoreHuman(message);
    computerScore += updateScoreComputer(message);
    
    
    currentResultText.textContent = message;
    humanScoreText.textContent = humanScore;
    computerScoreText.textContent = computerScore;

    currentResultText.parentElement.appendChild(currentResultText);
    humanScoreText.parentElement.appendChild(humanScoreText);
    computerScoreText.parentElement.appendChild(computerScoreText);
    
    if(humanScore==5 || computerScore==5){
        
        choiceButtons.forEach ((b)=> b.removeEventListener('click' , playRound));
        showResults(humanScore,computerScore);
    }

}

function updateScoreComputer(message){
    if(message.includes("You lose!"))
        return 1;
    else
        return 0;
}

function updateScoreHuman(message){
    if(message.includes("You win!"))
        return 1;
    else
        return 0;
}

//function to show the final results
function showResults(humanScore,computerScore){
    const finalResults = document.createElement("div");
    const container = document.createElement("div");
    const section = document.createElement("div");
    container.className="results final";
    finalResults.className = "results-content";
    section.className = "results-info";

    console.log("Final results : ");
    console.log("Your score : " + humanScore);
    console.log("Computer's score' : " + computerScore);

    const msg =  "Refresh the page to play again.";

    if (humanScore > computerScore)
        finalResults.textContent = "Congrats you win! " + msg;

    else if (humanScore < computerScore)
        finalResults.textContent = "Oops you lose! " + msg;
    else
        finalResults.textContent = "Tie! " + msg;
    
    container.appendChild(finalResults);
    section.appendChild(container);
    resultsInfo.insertAdjacentElement('afterend', section); 


}




