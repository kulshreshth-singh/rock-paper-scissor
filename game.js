let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");
const usercore = document.querySelector("#user-score");
const compcore = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = [ " rock " , " paper ", " scissors "];
    //rock, paper, scissors
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];

}

const drawGame = () => {
    console.log("game was draw");
    msg.innerText = "It's a draw. Play again";
    msg.style.backgroundColor ="#081b31";
}

let u = 1;
let c = 1;

const showWinner = (userWin , compChoice , userchoice) =>{
    if(userWin){
        console.log("you win!");
        msg.innerText = `You Win! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
        usercore.innerText = u;
        u++;
    }else{
        console.log("you lose.");
        msg.innerText = `You Lose! Your ${compChoice} beats ${userchoice}`;
        msg.style.backgroundColor ="red";
        compcore.innerText = c;
        c++;
    }
}


const playGame = (userchoice) =>{
    console.log( "user choice = ",userchoice);
    // generate computer choice-->modular
    const compChoice = genCompChoice();
    console.log("comp choice =",compChoice);

    if(userchoice === compChoice){
        //draw 
        drawGame();
    }else{
        let userWin = true;
        if(userchoice === " rock "){
            //scissor , paper
            userWin = compChoice === " paper " ? false : true;
        }else if (userchoice === " paper "){
            //rock , scissors
            userWin = compChoice === " scissors " ? false : true;
        }else{
            //rock , paper 
            userWin = compChoice === " rock " ? false : true;
        }

    
        showWinner(userWin , compChoice, userchoice);
    }

};

choices.forEach((choice) => {
    choice.addEventListener("click", ()=>{
        const userchoice = choice.getAttribute("id")
       
       playGame(userchoice);
    });
});



