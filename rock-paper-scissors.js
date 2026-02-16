let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");



const showWinner = (userWin,userChoice,compChoice) =>{
   if(userWin){
    userScore++;
    userScorePara.innerText = userScore;
    // console.log("You Win!");
    msg.innerText=`You Win! your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
   }
   else{
    compScore++;
    compScorePara.innerText= compScore;
    console.log("You Lose!");
    msg.innerText=`You Lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor="red";
   }
};

const drawGame=()=>{
    // console.log("Game Was Draw.");
    msg.innerText="Game was draw,Play again.";
    msg.style.backgroundColor="#081b31";
};


//  generate computer choice
const genCompChoice =() =>{
    const options=["rock","paper","scissors"];
   const randIdx= Math.floor(Math.random()*3);
   return options[randIdx];
};

const playGame=(userChoice) =>{
    // console.log("User Choice= ",userChoice);
    // generate computer choice
    const compChoice=genCompChoice();
    // console.log("Computer Choice=",compChoice);

    if(userChoice === compChoice){
        // Draw Game 
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice === "rock"){
            // scissotrs,paper 
            userWin= compChoice === "paper" ? false: true ;
        }else if(userChoice === "paper"){
            // rock ,scissors 
            userWin = compChoice === "scissors" ? false :true;
        }else{
            // rock, paper
            userWin = compChoice === "rock" ? false:true; 
        }
        showWinner(userWin);
    }
};

choices.forEach((choice)=>{
    // console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        // console.log("choice was clicked",userChoice);
        playGame(userChoice);
    });
});