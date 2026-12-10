// Q1. Variables and assignment
// Predict the output without running the code:

// let a = 10;
// let b = a;
// a = 25;
// b = 15;
// console.log(a);
// console.log(b);
// Output : 25
//          15


// Q2. Data types
// Predict the output and explain the reason:
// let a = "20";
// let b = 10;
// console.log(a + b);
// console.log(a - b);
// console.log(typeof (a + b));
// output : 2010
// 10
// string



// Q3. Operators
// What is the output?
// let x = 15;
// console.log(x % 4);
// console.log(x > 10 && x < 20);
// console.log(x === "15");
// output : 3
// true
// false


// Q4. Conditions
// Write only the if condition to check whether marks are between 75 and 90, including both 75 and 90.
// if(marks>=75 && marks<=90)

// Q5. Functions and return
// Predict the output:
// function calculate(a, b) {
//     let result = a + b;
//     return result;
//     console.log("Done");
// }
// let answer = calculate(10, 20);
// console.log(answer);
// Explain why "Done" is or isn't printed.

// output : 30
// because function block does not print it only returns the values



// Problem 1 — Swap two variables
// Level 1 · Variables
// Create two variables:
// let a = 10;
// let b = 20;

// Swap their values without using a third variable.
// Expected output:
// Before swapping:
// a = 10
// b = 20
// After swapping:
// a = 20
// b = 10

// Rules:
// - Don't create another variable.
// - Try using the destructuring method you learned on Day 1.
// - Print the values before and after swapping.

let a = 10;
let b = 20;
console.log("Before Swapping:");
console.log("a =", a);
console.log("b =", b);

[a, b] = [b, a];

console.log("After Swapping:");
console.log("a =", a);
console.log("b =", b);


// Problem 2 — Find the largest of three numbers
// Level: Basic | Concept: Conditions (if-else)

// Given:
// let a = 15;
// let b = 40;
// let c = 25;
// Expected output:
// Largest number = 40
// Rules:
// 1. Use if-else if-else.
// 2. Don't use Math.max().
// 3. Handle cases where two or all three numbers are equal.
// Hint: First ask yourself: What condition must be true for a to be the largest?
let l = 20;
let m = 20;
let n = 20;
if(l >= m && l >= n){
    console.log("Largest number =", l)
}
else if(m >= l && m >= n){
    console.log("Largest number =", m)
}
else{
    console.log("Largest number :", n)
}



// Problem 3 — Check Even or Odd
// Level: Basic | Concept: Conditions + Modulus operator
// Given:
// let num = 17;
// Expected output:
// 17 is an Odd number
// Rules:
// 1. Use if-else.
// 2. Don't use loops.
// 3. Don't use any built-in even/odd checking method.
// Hint: Remember the modulus operator % from Day 3.
// Think about:
// - What is the remainder when an even number is divided by 2?
// - What is the remainder when an odd number is divided by 2?
let num =17;
if(num % 2 === 0){
    console.log(num , "is an Even number")
}
else{
    console.log(num, "is an Odd number")
}


// Problem 4 — Sum of numbers from 1 to N
// Level 2 · Loops
// Given:
// let n = 5;
// Expected output:
// Sum = 15
// Rules:
// 1. Use a for loop.
// 2. Don't calculate the answer manually.
// 3. Use a variable named sum.
// 4. Start thinking about where to initialize sum, where to add each number, and where to print the final result.
// Hint: 1 + 2 + 3 + 4 + 5 = 15
// First answer the interview check about zero, then write Problem 4 in your file.
let num1 = 5;
let sum = 0;
for(let i = 1; i <= num1; i++){
    sum = sum + i;
}
console.log(sum)


// Problem 5 — Count the digits of a number
// Level 2 · Number logic
// Given:
// let num = 12345;
// Expected output:
// Number of digits = 5
// Rules:
// 1. Use a while loop.
// 2. Don't convert the number into a string.
// 3. Use % 10 and Math.floor().
// 4. Handle the special case where the number is 0.
// Hints:
// - % 10 extracts the last digit.
// - Math.floor(num / 10) removes the last digit.
// - Increase a counter each time the loop runs.
let num2 = 12345;
let digit_count = 0
if(num2 === 0){
    digit_count = 1
}
else{
    while(num2>0){
        num2 = Math.floor(num2/10)
        digit_count++
    }
}
console.log(digit_count)




// Problem 6 — Reverse a number
// Level 2 · Number logic
// Given:
// let num = 1234;
// Expected output:
// Reverse = 4321
// Rules:
// 1. Use a while loop.
// 2. Don't convert the number into a string.
// 3. Use % 10 to extract the last digit.
// 4. Use Math.floor() to remove the last digit.
// Hints — Think about these three steps
// 1. Extract the last digit:
//    let digit = num % 10;
// 2. Add it to the reversed number:
//    reverse = reverse * 10 + digit;
// 3. Remove the last digit:
//    num = Math.floor(num / 10);
// Your challenge: Understand why we multiply reverse by 10 before adding the new digit.

// Try the problem yourself and share your code.

let number = 1234
let reverse = 0
while(number > 0){
    let digit = number % 10
    reverse = reverse * 10 + digit
    number = Math.floor(number/10)
}
console.log(reverse)



// Problem 7 — Check whether a number is a palindrome
// Level 2 · Number logic
// A palindrome number reads the same forward and backward.
// Examples:
// Number	Reverse	Result
// 121	121	Palindrome
// 123	321	Not palindrome
// 1221	1221	Palindrome
// 4554	4554	Palindrome
// Given:
// let num = 121;
// Expected output:
// 121 is a Palindrome
// Hints
// You already know how to reverse a number!
// Your approach:
// 1. Store the original number in another variable.
// 2. Reverse the number using your previous logic.
// 3. Compare the original number with the reversed number.
// 4. Use if-else to print the result.
// Important: Keep the original number safe because your while loop changes the number.
let number1 = 121
let original_num = number1
let reverse1 = 0
while(number1>0){
    let digit = number1 % 10
    reverse1 = reverse1 * 10 + digit
    number1= Math.floor(number1/10)
}
if(reverse1 === original_num){
    console.log(reverse1, "is a palindrome")
}
else{
    console.log(reverse1, "is a non palindrome")
}



// Problem 8 — Sum of even digits
// Level 2 · Number logic
// Given:
// let num = 123456;
// Expected output:
// Sum of even digits = 12
// Because:
// 2 + 4 + 6 = 12
// Your task
// Write a program that:
// 1. Extracts the last digit using % 10.
// 2. Checks whether the digit is even.
// 3. Adds only even digits to sum.
// 4. Removes the last digit using Math.floor().
// Rules:
// - Use a while loop.
// - Don't convert the number into a string.
// - Use if inside the loop.
let num3 = 123456
let sum2 = 0
while(num3 > 0){
    let digit = num3 % 10
    if(digit %2==0){
        sum2 = sum2 + digit
    }
    num3 = Math.floor(num3/10)
}
console.log("Sum of even digits :", sum2)



// Problem 9 — Find the largest digit in a number
// Level 2 · Logic building
// Given:
// let num = 58329;
// Expected output:
// Largest digit = 9
// Hints
// You already know how to extract digits using % 10.
// Now we need one additional variable:
// let largest = 0;
// Think about these steps:
// 1. Extract the last digit.
// 2. Compare the extracted digit with largest.
// 3. If the extracted digit is greater, update largest.
// 4. Remove the last digit.
// 5. Repeat until the number becomes zero.
let num4 = 58329
let largest = 0
while(num4>0){
    let digit = num4% 10
    if(digit > largest){
        largest = digit
    }
    num4 = Math.floor(num4/10)
}
console.log("Largest digit :", largest)


// Problem 10 — Count even and odd digits
// Level 2 · Number logic
// Given:
// let num = 123456;
// Expected output:
// Even digits count = 3
// Odd digits count = 3
// Explanation:
// - Even digits: 2, 4, 6
// - Odd digits: 1, 3, 5
// Your task
// Create two counters:
// let evenCount = 0;
// let oddCount = 0;
// Inside the while loop:
// 1. Extract the last digit.
// 2. Check whether it is even or odd.
// 3. Increase the appropriate counter.
// 4. Remove the last digit.
let num5 = 123456;
let evenCount = 0;
let oddCount = 0;
while(num5>0){
    let digit = num5%10
    if(digit%2==0){
        evenCount++
    }
    else{
        oddCount++
    }
    num5 = Math.floor(num5/10)
}
console.log("Even digit counts :", evenCount)
console.log("Odd digit counts :",oddCount)



// Problem 11 — Find the factorial of a number
// Level 2 · Loops + logic
// Factorial means multiplying a number by every positive integer below it.
// For example:
// 5! = 5 \times 4 \times 3 \times 2 \times 1 = 120
// Given:
// let num = 5;
// Expected output:
// Factorial = 120
// Your task
// 1. Create a variable factorial = 1.
// 2. Use a for loop.
// 3. Multiply factorial by i in every iteration.
// 4. Print the final result.
// Important: Why should we initialize factorial with 1, not 0?
// Also remember:
// 0! = 1
// Try writing the solution yourself and share it.
let num6 = 5
let factorial = 1
for(let i = 1; i <=num6; i++){
    factorial = factorial*i;
}
console.log("Factorial =", factorial)



// Problem 12 — Find the second-largest number in an array
// Level 3 · Array logic
// Now we're moving from number logic to arrays. This is an important foundation for LeetCode.
// Given:
// let arr = [10, 30, 20, 50, 40];
// Expected output:
// Second largest = 40
// Rules
// 1. Use a for loop.
// 2. Don't use sort().
// 3. Don't use Math.max().
// 4. Don't create another sorted array.
// Hints
// Create two variables:
// let largest = -Infinity;
// let secondLargest = -Infinity;
// For every element, think about these conditions:
// - If the current element is greater than largest, what should happen to the old largest?
// - Otherwise, if the current element is greater than secondLargest but smaller than largest, what should happen?
// Important: First try to understand where each condition belongs inside the loop. Also, we'll treat "second largest" as the second-largest distinct value, so duplicate maximum values won't count twice.
let arr = [5, 5, 5, 5 , 5]
let largest_num = -Infinity
let second_largest1 = -Infinity
for(let i = 0; i < arr.length; i++){
    if(arr[i]>largest_num){
        second_largest1 = largest_num;
        largest_num = arr[i];
    }
    else if(arr[i]>second_largest1 && arr[i]<largest_num){
        second_largest1 = arr[i]
    }
}
console.log("Largest : ", largest_num)
console.log("Second largest : ", second_largest1)




// Problem 13 — Remove duplicates from an array
// Level 3 · LeetCode preparation
// Given:
// let arr = [1, 2, 2, 3, 4, 4, 5];
// Expected output:
// [1, 2, 3, 4, 5]
// Rules:
// 1. Use a for loop.
// 2. Don't use Set.
// 3. Create a new empty array.
// 4. Don't use built-in methods that automatically remove duplicates.
// Hints:
// Create:
// let uniqueArr = [];
// Now think:
// - How will you check whether the current element already exists in uniqueArr?
// - Which loop can check each element of uniqueArr?
// - Add the current element only if it hasn't appeared before.
// let arr1 = [1,2,2,3,4,4,5]
// for(let i = 0; i<arr1.length; i++){
//     let uniqueArr = [];
//     if(arr1[i]!=uniqueArr[i]){
//         uniqueArr = uniqueArr[arr1[i]]
//     }
// }
// console.log(uniqueArr)


let arr1 = [1,2,2,3,4,4,5]
let uniqueArr = []
for (let i = 0; i < arr1.length; i++) {
    let current = arr1[i];
    let found = false;
    for(let j =0; j<uniqueArr.length; j++){
        if(uniqueArr[j] === current){
            found = true;
            break;
        }
    }
    if(found === false){
        uniqueArr.push(current)
    }
}
console.log(uniqueArr)



// Problem 14 — Find the frequency of each element
// Given:
// let arr = [2, 5, 2, 8, 2, 5];
// Expected output:
// 2 occurs 3 times
// 5 occurs 2 times
// 8 occurs 1 time
// Rules:
// - Use loops.
// - Don't use Map or objects for counting yet.
// - Try to avoid printing the same number's frequency multiple times.

let arr2 = [2, 5, 2, 8, 2, 5];

for (let i = 0; i < arr2.length; i++) {
    let current = arr2[i]
    let count = 0
    let found = false
    for(let j = 0; j< i; j++) {
        if(current === arr2[j]){
            found = true;
            break
        }
    }
    if(found === false){
        for(let j = 0; j< arr2.length; j++){
            if(current === arr2[j]){
                count++
            }
        }
        console.log(arr2[i], "appears", count, "times");
    }
}



// Problem 15: Find the missing number
// Let's move to a new problem.
// Given an array containing numbers from 1 to 6, one number is missing.
// let arr = [1, 2, 3, 5, 6];
// Expected output:
// Missing number: 4
// Rules:
// - Use loops.
// - Don't use sort().
// - Don't use includes().
// - Try solving it without creating another array.
// First, understand the logic
// The complete sequence should be:
// 1, 2, 3, 4, 5, 6
// But the actual array is:
// 1, 2, 3, 5, 6
// Your first task: Explain how you would check whether each number from 1 to 6 exists in the given array.
// Don't write the complete code yet. Let's build the logic step by step.
let arr4 = [1, 2, 3, 4, 5];
if (arr4[0] !== 1) {
    console.log("Missing number:", 1);
}
if(arr4[arr4.length -1] !== 6){
    console.log("Missing number: ", 6)
}
for (let i = 0; i < arr4.length - 1; i++) {
    if (arr4[i] + 1 !== arr4[i + 1]) {
        console.log("Missing number:", arr4[i] + 1);
    }
}