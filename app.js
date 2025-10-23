let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll('.choice');

const gencompchoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const msg = document.querySelector('#msg'); 
const userScorePara = document.querySelector('#user-score');
const compScorePara = document.querySelector('#comp-score');

const showWinner = (userwin) => {
    if (userwin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "You Win!";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = "You Lose!";
    }}

const drawGame = () => {
    msg.innerText = "It's a tie!";
}

const playgame = (userChoice) => {
    const compChoice = gencompchoice();

    if (userChoice === compChoice) {
        drawGame();
    }else{
        let userWins = true;
        if (userChoice === 'rock') {
           userWins =  compChoice === "paper" ? false : true;
    } else if (userChoice === 'paper') {
           userWins =  compChoice === "scissors" ? false : true;
    } else {
           userWins =  compChoice === "rock" ? false : true;
    }
    showWinner(userWins);
}
}
choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
        playgame(userChoice);
    });

});
