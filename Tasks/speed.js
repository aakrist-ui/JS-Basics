const prompt = require("prompt-sync")();

let car = {
    brand : "toyota",
    speed : 0,

    accelerate(amount){
        this.speed += amount;
        console.log(`Your are acclerating. Your current speed is:${this.speed}`);
    },
    brake(amount){
        this.speed -= amount;
        console.log(`You are braking. Your current speed is:${this.speed}`);
    },
    checkspeed(){
        let check = this.speed;
        console.log("The speed is:",check);
    }
}
car.accelerate(70);
car.brake(40);
car.checkspeed();