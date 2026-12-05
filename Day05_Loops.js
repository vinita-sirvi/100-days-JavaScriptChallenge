// 1. Revision warm-up
// Before learning something new, let's revise Day 4.

// Q1. What will this print?
// let x = 10;
// if (x > 5) {
//     console.log("A");
// } else {
//     console.log("B");
// }
// Output : A 


// Q2. What is the difference between && and ||?
// && used when we need both conditions should be true and || used when at least one condition should be true. 

// Q3. What will 15 % 2 return?
// output : 1 

// Q4. Write a condition to check whether a number is between 10 and 50, inclusive.
// number >= 10 && number >=50

// Try answering these in your notebook. We'll check them during your lesson review.


// Exercise 1: Multiplication table
let num = 5;
for(let i = 1; i<=10; i++){
    console.log(num + " * " + i + " = " + num*i) 
} 


// Exercise 2: Factorial program
// Factorial means multiplying a positive integer by every positive integer below it, down to 1.
let num1 = 5
let factorial = 1;

for(let i = 1; i<=5; i++){
    factorial = factorial*i;
    // console.log(Factorial)
}
console.log("Factorial : ", factorial)



// Problem-solving and LeetCode preparation
// Now we'll connect loops with logical thinking.
// These problems are additional to your workbook exercises.
// Level 1 — Beginner
// Start here

// Problem 1: Print numbers from 1 to 20
// Expected output: 1 2 3 ... 20
for(let i = 1; i <=20; i ++){
    console.log(i)
}


// Problem 2: Print even numbers from 1 to 50
// Hint: Think about the remainder when dividing by 2.
for(let i = 1; i<=50; i++){
    if(i%2===0){
        console.log(i)
    }
}


// Problem 3: Find the sum of numbers from 1 to N
// Example:
// let n = 5;
// Expected output: 15
let n = 5
let sum = 0
for(let i = 0; i<=5; i++){
    sum = sum + i;
}
console.log(sum)



// Level 2 — Logic building
// Problem 4: Count the digits of a number
// Example: 5832 → 4 digits.
// Hint: Think about repeatedly dividing by 10.
let num2 = 0;
let digit_count = 0;

if (num2 === 0) {
    digit_count = 1;
} else {
    while (num2 > 0) {
        num2 = Math.floor(num2 / 10);
        digit_count++;
    }
}

console.log(digit_count);


// Problem 5: Reverse a number
// Example: 1234 → 4321.
// Hint: Think about % 10 and Math.floor(num / 10).
let num3 = 1234
let Reverse = 0
while(num3 > 0){
    Reverse = Reverse * 10 + num3%10;
    num3= Math.floor(num3/10)
}
console.log(Reverse)            


// Level 3 — LeetCode foundation
// Problem 6: Check whether a number is a palindrome
// Example: 121 → palindrome.
// Example: 123 → not a palindrome.
// Hint: Reverse the number and compare it with the original number.
let num4 = 121
let original_num = num4
let reverse = 0
while(num4 > 0){
    reverse = reverse * 10 + num4%10;
    num4= Math.floor(num4/10)
}
console.log(reverse)

// console.log("It is palindrome")
if(reverse === original_num){
    console.log("It is palindrome")
}            
else{
    console.log("non palindrome")
}


// Interview questions
// Try answering these in your own words:
// 1. What is a loop, and why do we use it?
// loop is basically repeat the block of code while a condition is satisfied. 

// 2. What is the difference between for and while?
// for loop used when we how many times we should iterate the loop and while is used when we does not know how many times we iterate the loop. 

// 3. Why does do...while execute at least once?
// because it execute before checking the condition . 

// 4. What is an infinite loop?
// i initialize before the loop and update it inside the loop. If we forget i++, the condition may remain true forever. This is called an infinite loop. 


// 5. What is the difference between break and continue?
// break imidiately stop the loop and continue skip the current iteration and moves to next iteration . 


// 6. What is the initial value of the factorial variable, and why?
// it should be 1 because if we initialize it with 0 then every multiplication becomes 0. 


// Task 2: Make factorial dynamic
// Instead of hardcoding 5, use:
// let num = 6;
// Expected output: 720.
// Also test 0.
let num5 = 0
let factorial1 = 1;

for(let i = 1; i<=num5; i++){
    factorial1 = factorial1*i;
    // console.log(Factorial)
}
console.log("Factorial : ", factorial1)



// Task 3: Practise while and do...while
// Write two separate programs:
// - Print numbers from 1 to 10 using while.
// - Print numbers from 1 to 10 using do...while.
let num6 = 1;
while(num6<=10){
    console.log(num6);
    num6++;
}

let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 10);



// Task 4: New logic challenge
// Find the sum of all even digits in a number.
// Example:
// let num = 123456;
// Expected output:  2+4+6=12
// Hints:
// - Extract the last digit using % 10.
// - Check whether the digit is even.
// - Add only even digits to sum.
// - Remove the last digit using Math.floor().

let number = 123456;
let sum1 = 0;
while(number > 0){
    let digit = number % 10
    if(digit % 2 ==0){
        sum1 = sum1 + digit
    }
    number = Math.floor(number/10)
}
console.log("Sum of even digits :", sum1)




