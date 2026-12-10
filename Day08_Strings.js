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
let str = "MADAM";

for (let i = str.length - 1; i >= 0; i--) {
    console.log(str[i]);
}