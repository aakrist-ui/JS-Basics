//Vowel count
// let string = "this is vowel sentence.";
// let vowels = "aeiou"
// count = 0;

// for(let ch of string){
//     if(vowels.includes(ch)){
//     count++;
//     }
// }
//console.log(count);


//Consonent count
// let string = "this is a consonent sentence.";
// string = string.replaceAll(" ", "");
// let vowels = "aeiou";
// let count = 0;

// for(let ch of string){
//     if(!vowels.includes(ch)){
//         count++;
//     }
// }
//console.log(count);


//Reverse a string
// let word = "aakrist";
// for(let ch = word.length -1; ch >=0; ch--){
//     reverse = word[ch];
//}


// let word = "aakrist";
// let reverse = "";
// for(ch = word.length -1; ch>=0; ch--){
//     reverse+= word[ch];
// }
// console.log(reverse);


//Palindrome
// let str = "level";
// let reverse = "";
// for(let i = str.length - 1; i >= 0; i--){
//     reverse += str[i];
// }
// if(str === reverse){
// console.log("The string is palindrome.");
// }else{
//     console.log("The string is not palindrome.")
//}


//Longest word in a sentence
// let sentence = "this is the example of longest word in a sentence.";
// let words = sentence.split(" ");
// let longest = "";

// for(let word of words){
//     if(word.length > longest.length){
//         longest = word;
//     }
// }
// console.log(longest);


//Shortest word in a sentence
// let sentence = "this is the example of shortest word in a sentence.";
// let words = sentence.split(" ");
// let shortest = words[0];

// for(let word of words){
//     if(word.length < shortest.length){
//         shortest = word;
//     }
// }
//console.log(shortest);


//Capitalization of first letter in the sentence
// let string = "this is the capitalization of first letter of each word.";
// let words = string.split(" ");
// let result = [];

// for(let word of words){
//     let capital = word[0].toUpperCase() + word.slice(1);
//     result.push(capital);
// }
//console.log(result.join(" "));


//Remove Duplication 
// let sentence = "gghghiinppp"
// let words = sentence.split(" ");
// let unique = new Set(sentence);
// console.log(...unique);


