//...Printing first and last elements in an array.
//let fruits = ["apple", "mango", "orange", "banana", "avacado"];
//console.log(fruits[0]);
//console.log(fruits[4]);

//...Adding the last element in array.
//let fruits = ["apple", "mango", "orange", "banana", "avacado"];
//let a = fruits.push("grape");
//console.log(fruits);

//...Removing last element in array.
//let fruits = ["apple", "mango", "orange", "banana", "avacado"]
//let a = fruits.shift();
//console.log(fruits);

//...Finding the length of an array.
//let fruits = ["apple", "mango", "orange", "banana", "avacado"]
//let a = fruits.length;
//console.log(a);

//...Finding the sum of elements in an array.
 //let nums = [1,2,3,4,5,6,7,8,9,10];
 //let num = 0;
 //for(let i = 0; i < nums.length; i++ ){
 //   num += nums[i];
 //}
 //console.log(num);

 //...Finding the largest number in an array.
 //let nums = [1,2,3,4,5,6,7,8,9,10];
 //let large = Math.max(...nums);    //Spread operator
 //console.log(large);

//...Using MAP() to double each element
 //let nums = [1,2,3,4,5,6,7,8,9,10];
 //let newarray = nums.map(num => num * 2);
 //console.log(newarray);
 //console.log(nums);

//...Using MAP() to convert an array string to its length
//  let fruits = ["apple", "banana", "cherry"];
//  let newarray = fruits.map((_,index)=>(
//     index+1
//  ));
//  console.log(newarray);
//  console.log(fruits);

//...Using MAP()to convert array into all names
//let users = [
  //  {name: "Alice", age: 20},
    //{name: "Bob", age: 25},
    //{name: "Charlie", age: 30}
  //];
  
//let newarray = users.map(item =>item.age);
//console.log(newarray);


//...Using FILTER() to print numbers greater than 20
//let num = [10, 15, 20, 25, 30];
//let newarray = num.filter(nums => nums > 20);
//console.log(newarray);


//...Using FILTER() print items of length less than 4
//let animals =["cat", "dog", "elephant", "fox"];
//let newarray = animals.filter(item => item.length < 4);
//console.log(newarray);

//...Using FILTER() printing names older than 22
//let users = [
  //  {name: "Alice", age: 20},
    //{name: "Bob", age: 25},
    //{name: "Charlie", age: 30}
  //];
  //let newarray = users.filter(items => items.age > 22);
  //console.log(newarray);

//...Using FIND() printing first element greater than 10
  //let list = [5, 12, 8, 130, 44];
  //let newarray = list.find(num => num > 10);
  //console.log(newarray);


//Sum of numbers 
// let numbers = [1, 2, 34, 5, 6, 6];
// let num = 0;
// for(let i = 0; i < numbers.length; i++){
//   num += numbers[i];
//}
//console.log(num);
  

//Finding Largest number 
// let numbers = [1, 4, 6, 99, 78];
// largest_num = Math.max(...numbers);
//console.log(largest_num);


//Largest number
// let numbers = [1, 3, 5, 77];
// let largest_num = [];
// for(let i of numbers){
//   if(i > largest_num){
//     largest_num = i;
    
//   }
// }
//console.log(largest_num);
 

//Finding Smallest number 
// let numbers = [ 2, 4, 5, 6, 3, 7];
// let smallest_num = numbers[0];
// for(let i of numbers){
//   if(i < smallest_num){
//     smallest_num = i;
//   }
// }
//console.log(smallest_num);


let arr = [2, 3, 5, 6, 8];
for(let i = arr.length -1; i >= 0; i--){
  console.log(arr[i]);
}
