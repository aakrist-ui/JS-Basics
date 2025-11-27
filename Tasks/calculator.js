const prompt = require("prompt-sync")();

function numbers(){
let n1 = prompt("Enter first number: ");
let n2 = prompt("Enter second number: ");
n1 = Number(n1);
n2 = Number(n2);
return n1;
return n2;
}

let calculator = {
    num1 : 0,
    num2 : 0,

    add(){
        let nums = numbers();
        if(isNaN(this.num1) || isNaN(this.num2)){
            console.log("Enter a valid number.");
            return;
        }
        console.log("Sum: ", this.num1 + this.num2);
    },
    subtract(){
        let nums = numbers();
        if(isNaN(this.num1) || isNaN(this.num2)){
            console.log("Enter a valid number.");
            return;
        }
        console.log("Difference: ", this.num1 - this.num2);
    },
    multiply(){
        let nums = numbers();
        if(isNaN(this.num1) || isNaN(this.num2)){
            console.log("Enter a valid number");
            return;
        }
        console.log("Product: ", this.num1 * this.num2)
    },
    divide(){
        let nums = numbers();
        if(isNaN(this.num1) || isNaN(this.num2)){
            console.log("Enter a valid number.");
            return;
    }
    console.log("Division: ", this.num1 / this.num2);
}}
calculator.add();
calculator.subtract();
calculator.multiply();
calculator.divide();
