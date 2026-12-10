// Q1. What will be the output?

// let str = "JavaScript";
// console.log(str.length);
// console.log(str[0]);
// console.log(str[str.length - 1]);
//output : 10
// J
// t

// Q2. What is the difference between these two?

// let a = 10;
// let b = "10";
// a have number datatype and b has string datatype 

// Q3. What does this condition check?
// if (arr[i] === arr[i + 1])
// it checks the 1st index value and the index value of next to it is same or not . 
// Answer these first. Then we'll move to strings.


// our first coding task 
// Don't write the complete palindrome checker yet.
// Write a program that:
// Takes the string "javascript".
// Creates an empty variable called reverse.
// Uses a for loop from the last index to the first.
// Adds each character to reverse.
// Prints the reversed string.
// let str = "JavaScript";
// let reverse = ""
// for (let i = str.length - 1; i >= 0; i--) {
//     reverse +=str[i];
// }
// console.log(reverse)


// Next challenge — Build a Palindrome Checker
// Now let's reuse your reversal logic.
// Given:
// let str = "madam";
// Expected output:
// madam is a palindrome
// Another test:
// let str = "hello";
// Expected output:
// hello is not a palindrome
// Your task
// Complete these steps:
// Store the original string.
// Reverse the string using your previous code.
// Compare the original string with the reversed string.
// Use if...else to display the result.
let str1 = "Madam";
let original_Str = str1
let reverse1 = ""
for (let i = str1.length - 1; i >= 0; i--) {
    reverse1 +=str1[i];
}
if(original_Str.toLocaleLowerCase() === reverse1.toLowerCase()){
    console.log(original_Str , "is a palindrome")
}
else{
    console.log(original_Str ,"is not a palindrome")
}




// Q1. Reverse a string
// let str = "JavaScript";
// Expected output:
// tpircSavaJ
let str = "JavaScript";
let reverse = ""
for (let i = str.length - 1; i >= 0; i--) {
    reverse +=str[i];
}
console.log(reverse) 



// Q2. Count vowels in a string
// let str = "javascript";
// Expected output:
// 3
// Hint: vowels are a, e, i, o, u.
let str2 = "javascript"
let vowels = ["a", "e", "i", "o", "u"]
let count = 0;
for(let i =0; i<=str2.length-1; i++){
    for(let j = 0; j<=vowels.length-1; j++){
        if(vowels[j] === str2[i]){
            count++
        }
    }
}
console.log(count)



// Q3. Count the number of spaces
// let str = "I love learning JavaScript";
// Expected output:
// 3
let str3 = "I love learning JavaScript"
spaceCount = str3.split(" ").length - 1;
console.log(spaceCount)


// Q4. Remove spaces from a string
// let str = "Java Script";
// Expected output:
// JavaScript
let str4 = "Java Script";
let result = str4.replaceAll(" ","")
console.log(result)


// 7. Interview check
// Answer these in your own words:
// 1. Are JavaScript strings mutable or immutable?
// they are immutable . 

// 2. What does str.length return?
// returns the length of the String. 

// 3. What is the difference between toUpperCase() and toLowerCase()?
// toUpperCase() used to convert strings into uppercase and toLowerCase() used to convert strings into lowercase. 

// 4. Why do we use i >= 0 when reversing a string?
// to go till the 0th index . 

// 5. Why do we preserve the original string before reversing it?
// bcz after reversing we need to compare it with original string . 


let str5 = "nurses run";
let cleaned = str5.toLowerCase().replaceAll(" ", "");
console.log(cleaned);
let original_String = cleaned
let reverse2 = ""
for (let i = cleaned.length - 1; i >= 0; i--) {
    reverse2 +=cleaned[i];
}
if(original_String === reverse2){
    console.log(original_String , "is a palindrome")
}
else{
    console.log(original_String ,"is not a palindrome")
}



// Final Day 8 logic challenge
// Let's test whether you can independently apply everything.
// Problem: Count vowels without using a nested loop.
// Given:
// let str = "I Love JavaScript";
// Expected output:
// Vowels: 6
// Rules:
// - Use a for loop.
// - Use toLowerCase().
// - Use if condition.
// - Don't use a nested loop.
// - Don't use includes() yet.
// Hint: Check whether the current character is equal to any of the five vowels using logical OR (||).
let str6 = "I Love JavaScript";
str6 = str6.toLowerCase();
let count1 = 0
for(let i = 0; i<=str6.length-1; i++){
    if(str6[i] === "a" || str6[i]=== "e" || str6[i]=== "i" || str6[i] ==="o" || str6[i] ==="u"){
        count1++
    }
}
console.log(count1)



// Interview check
// Answer these three questions:
// 1. Why did we initialize count1 = 0 instead of count1 = 1?
// because the starting count is 0 we dont know is there any vowels are there in the String. and sum should be initialize with 0 and multiplication should be initialize with 1. 

// 2. Why did we use || instead of &&?
// because || check that any one of them condition should be true. 

// 3. What would happen if we removed toLowerCase() and the input was "APPLE"?
// it is a case sensitive so the match could not found . 