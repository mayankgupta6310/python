// guess no by the user:
let gameNum=25;

let userNum=prompt("Guess the game no:");
while(userNum != gameNum){
    userNum = prompt(" you entered the wrong number,guess again:");
}
console.log("congratulation, you entered the right number");

// let fullName=prompt("enter your Name:")
// userName="@"+fullName+fullName.length;
// console.log("userName:",userName);
