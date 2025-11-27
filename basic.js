//console.log('I like pizza')
//window.alert('I like pizza......')

//document.getElementById("myH1").textContent = "Hello";
//document.getElementById("myP").textContent = "I like pizza";

//let age = 30;
//gpa = 2.45;
//console.log(age);
//console.log(`You are ${age} years old.`)
//console.log(gpa)

//let firstname = "bro";
//console.log(typeof firstname);

//let online = "true";
//console.log(online)

//let fullName = "Aakrist Rayamajhi";
//let age = 20;
//let student = true;
//document.getElementById("p1").textContent = `Your name is ${fullName}`;
//document.getElementById("p2").textContent = `You are ${age}`;
//document.getElementById("p3").textContent = `You are a student: ${student}`;

//let students = 30;
//students = students + 1;
//students = students * 2;
//students += 1;
//console.log(students);

//let username;
//username = window.prompt("Whats your username?");

//...User Input
//let username;
//document.getElementById("mysubmit").onclick = function(){
    //username = document.getElementById("mytext").value; 
    //document.getElementById("myh1").textContent = `Hello ${username}`}

//...Type Conversion
//let age = window.prompt("age");
//age = Number(age);
//age += 1;
//console.log(age);

//...While Loops
//let username = "";
//while(username === ""){
  //  username = window.prompt('Enter your name');}
//console.log(`hello ${username}`)

//let loggedIn = false;
//let username;
//let password;

//while(!loggedIn){
   // username = window.prompt('Enter your name: ');
    //password = window.prompt('Enter password: ');

    //if(username === "myusername" && password === "mypassword"){
        //loggedIn = true;
        //console.log("You are logged in.");}
    //else{
      //  console.log("Invalid credentials.");}}

//...For Loops
//for(let i = 0; i <= 10; i++){
  //if(i == 8){
    //continue;}
  //else{
    //console.log(i)}}

//...Functions
    //function happybirthday(age){
  //console.log("happy birthday");
  //console.log(age);}
//happybirthday();

//function add(x, y){
  //return x + y; }
//console.log(add(2, 3));

//function isEven(number){
  //if (number % 2 === 0){
    //return true;}
    //return false;
    //else{}}
//console.log(isEven(2));

//for (let i = 1; i<=5; i++){
  //console.log(i);}

  //function addNumbers(x, y){
    //return x + y;}
  //console.log(addNumbers(2, 6));

  //const fruits = ["apple", "banana"];
  //fruits.push("cherry");
  //console.log(fruits);
  
  //function printSquares(){
    //for(let i = 1; i <= 5; i++ ){
      //console.log(i **2 );}}
//(printSquares());

//const mypromise = new Promise((resolve) => {
  //setTimeout(() => resolve("Sucess"), 2000);});

  //const promise = new Promise((resolve, reject) => {
    //resolve("Done");})
  //promise.then((msg) => console.log(msg)).catch((err) => console.log(err));

  //const promise = new Promise((resolve, reject) => {
    //reject("Error");});
  //promise.then((msg) => console.log("Success", msg)).catch((err) => console.log("Fail", err));

  //function delayedHello(){
    //return new Promise((resolve) => {
      //setTimeout(() => {
        //resolve("Hello");
      //}, 3000);});}
  //delayedHello().then(console.log);

//const myPromise = new Promise((resolve) => resolve("Done!"));
//async function showMessage() {
  //let msg = await myPromise;
  //console.log(msg);}
//showMessage(); 

//function randomPromise() {
  //return new Promise((resolve, reject) => {
    //const success = Math.random() > 0.5;
    //success ? resolve("Success!") : reject("Failed!");});}

//async function run() {
  //try {
    //const result = await randomPromise();
    //console.log(result);} catch (error) {
    //console.log(error);}}
//run();

//async function fetchTodo() {
  //const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  //const data = await response.json();
  //console.log(data.title);}
//fetchTodo();

//...RandomNumber
//let randomNum = Math.floor(Math.random() * 6 + 1);
//console.log(randomNum);

//...Checked property
/* const mycheckbox = document.getElementById("mycheckbox");
const visabtn = document.getElementById("visabtn");
const mastercardbtn = document.getElementById("mastercardbtn");
const paypal = document.getElementById("paypalbtn");
const mysubmit = document.getElementById("mysubmit");
const subresult = document.getElementById("subresult");
const paymentresult = document.getElementById("paymentresult");

mysubmit.onclick = function(){

    if(mycheckbox.checked){
      subresult.textContent = `You are subscribed.`;
    }
    else{
      subresult.textContent = `You are not subscribed.`;
    }

    if(visabtn.checked){
      paymentresult.textContent = `Your paying with visa.`;
    }else if(mastercardbtn.checked){paymentresult.textContent = `You are paying with mastercard.`;
    }
    else if(paypalbtn.checked){
      paymentresult.textContent = 'You are paying with paypal.';
    }
    else{
      paymentresult.textContent = `You must select a payment type.`;}} */

//...Ternary operator
/*let age = 21;
let message = age >= 18 ? "You are an adult" : "You are minor";
console.log(message);*/

//let time = 12;
//let message = time <= 12 ? "Good morning" : "Good afternoon";
//console.log(message)

//let isstudent = true;
//let message = isstudent ? "You are a student": "You are not a student.";
//console.log(message);



//...Switch
/* let day = 7;
>>>>>>> 293f1f9 (Updating Learning folder)
switch(day){
  case 1:
    console.log("It is monday");
    break;
  case 2:
    console.log("It is tuesday.");
    break;
  case 3:
    console.log("It is wednesday.");
    break;
  case 4:
    console.log("It is thursday.");
    break;
  case 5:
    console.log("It is friday.");
    break;
  case 6:
    console.log("It is saturday.");
    break;
  case 7:
    console.log("It is sunday.");
    break;
    default:
      console.log(`${day} is not a day.`);} */

/* let testscore = 92;
let lettergrade;
switch(true){
  case testscore >= 90:
    lettergrade = "a";
    break;
    case testscore >= 80:
    lettergrade = "b";
    break;
    case testscore >= 70:
    lettergrade = "c";
    break;
    case lettergrade >= 60:
    lettergrade = "d";
    break;
    case lettergrade >= 50:
      lettergrade = "e";
      break;}
console.log(lettergrade);*/


//...String methods
//let username = "brocode";
//console.log(username.charAt(6));

//let user = "Messi";
//console.log(user.indexOf("s"));

//let username = "CODE";
//console.log(username.toLowerCase());

//let phone = "9845-56-87";
//phone = phone.replaceAll("-", "");
//console.log(phone);

//...String Slicing
//const email = "bro1@gmail.com";
//let username = email.slice(0, email.indexOf("@"));
//let extension = email.slice(email.indexOf("@"));
//console.log(username);
//console.log(extension);

/* function printA(a){
  for(let i =1; i<=20; i++){
    if(i==a){
      console.log(i);
      break
    }
    console.log(i)}}
printA(5);*/


//...Calling the method
// let student = {
//   name : "aakrist",
//   age : 20,
//   info(){
//     console.log(this.name, this.age);
//   }
// }
//student.info();

//...Creating a calculator object with add() method
// let calculator = {
//   num1 : 3,
//   num2 : 5, 
//   add(){
//     return this.num1 + this.num2;
//   }
// };
// console.log(calculator.add());


// person = {
//   name : "messi",
//   sayHello(){
//     console.log("Hello", this.name);
//   }
// }
//person.sayHello();

//...Bank object with withdraw method
// let bankacc = {
//   balance : 5000,
//   withdraw(){
//     let amt1 = prompt("Enter amount to withdraw: ");
//     amt1 = Number(amt1);
//     let withdrawAmt = this.balance - amt1;
//     console.log(withdrawAmt);
//   } 
// }
// bankacc.withdraw();


//...Constructors
// function Car(make, model, year, color){
//   this.make = make,
//   this.model = model,
//   this.year = year,
//   this.color = color,
//   this.drive = function(){console.log(`You drive the ${this.model}`)}
// }

// const car1 = new Car("Ford", "Mustang", 2024, "red");
// const car2 = new Car("Ford", "Mustang", 2024, "blue");
// const car3 = new Car("Ford", "Mustang", 2024, "green");

// console.log(car1.make);
// console.log(car1.model);
// console.log(car1.year);
// console.log(car1.color);

// console.log(car2.make);
// console.log(car2.model);
// console.log(car2.year);
// console.log(car2.color)

// console.log(car3.make);
// console.log(car3.model);
// console.log(car3.year);
// console.log(car3.color)

// car1.drive();
// car2.drive();
//car3.drive();


//...Classes
// class Product{
//   constructor(name, price){
//     this.name = name;
//     this.price = price;
//   }


// displayProduct(){
//   console.log(`Product: ${this.name}`);
//   console.log(`Price: ${this.price.tofixed(2)}`);
//   }
//   calcluateTotal(salesTax){
//     return this.price + (this.price * salesTax);
//   }
// }
// const salesTax = 0.05;
// const product1 = new Product("shirt", 20);
// const product2 = new Product("pants", 22);
// const product3 = new Product("Underwear", 100);

// product1.displayProduct();

// const total = product1.calcluateTotal(salesTax);
//console.log(`Total price (with tax): ${total.tofixed(2)}`);




































