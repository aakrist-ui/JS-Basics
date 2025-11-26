const prompt = require("prompt-sync")();

function getAmount() {
    let ask = prompt("Enter your amount: ");
    ask = Number(ask);
    return ask;
}

let bankAccount = {
    balance: 0,

    deposit() {
        let amt = getAmount();

        if (isNaN(amt) || amt <= 0) {
            console.log("Enter a valid amount.");
            return;
        }

        this.balance += amt;
        console.log(`Deposited: ${amt}`);
        console.log(`New balance: ${this.balance}`);
    },

    withdraw() {
        let amt = getAmount();

        if (isNaN(amt) || amt <= 0) {
            console.log("Enter a valid amount.");
            return;
        }

        if (amt > this.balance) {
            console.log("Insufficient balance!");
            return;
        }

        this.balance -= amt;
        console.log(`Withdrawn: ${amt}`);
        console.log(`New balance: ${this.balance}`);
    },

    checkBalance() {
        console.log(`Current balance: ${this.balance}`);
    }
};

bankAccount.deposit();
bankAccount.withdraw();
bankAccount.checkBalance();
