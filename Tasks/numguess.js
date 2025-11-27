const prompt = require("prompt-sync")();

let secret_num = 5;
let guess = prompt("Guess the number: ");
guess = Number(guess);
let random_num = Math.random() * 10;

if(isNaN(guess)){
    console.log("Enter a valid number.");   
}else if(guess == secret_num){
    console.log("You got it right.");
}else{
    console.log("You got it wrong.");
    console.log("Correct number:", Math.round(secret_num));
}

