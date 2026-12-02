// Exercise 1 — Positive, negative or zero

// Create a variable num.
// - If greater than 0 → Positive
// - If less than 0 → Negative
// - Otherwise → Zero

let num = -23;
if(num===0){
    console.log("Zero")
}
else if(num>=0){
    console.log("Positive")
}
else{
    console.log("Negative")
}

// Exercise 2 — Even or odd
// Hint: Use the modulus operator %.
// let num = 17;

// Check whether the number is even or odd.

let num1 = 17;
if(num1%2==0){
    console.log("Even");
}
else{
    console.log("Odd")
}



// Exercise 3 — Largest of three numbers
// let a = 25;
// let b = 50;
// let c = 35;


// Find and print the largest number using if...else.

// let a = 25;
// let b = 50;
// let c = 35;
// if(a>=b && a>=c){
//     console.log(a)
// }
// else if(b>=a && b>=c){
//     console.log(b)
// }
// else{
//     console.log(c)
// }



// Exercise 4 — Switch calculator
// Create two numbers and an operator.
// let a = 20;
// let b = 10;
// let operator = "+";


// Use switch to perform:
// - Addition
// - Subtraction
// - Multiplication
// - Division
// Use default for an invalid operator.

// let a = 20;
// let b = 10;
// let operator = "+";
// switch (operator) {
//     case "+" :
//         console.log(a+b);
//         break;
//     case "-" :
//         console.log(a-b);
//         break;
//     case "*" :
//         console.log(a*b);
//         break;
//     case "/" :
//         console.log(a/b);
//         break;
//     default:
//         console.log("Invalid Operator");

// }



// Exercise 5 — Grade calculator project
// Build your own grade calculator.
// Requirements:
// 1. Take marks using prompt().
// 2. Convert marks into a number.
// 3. Check that marks are between 0 and 100.
// 4. Apply these grade ranges:
// Marks	Grade
// 90–100	A
// 75–89	B
// 60–74	C
// 40–59	D
// Below 40	Fail
// 5. Print the grade.

 
// 8. Interview questions
// Try answering these in your own words:
// 1. What is the difference between if and else if?
// if excute only when its condition is true. else if used when we have multiple conditions. 

// 2. Why do we use else?
// when if and else if conditions gets fail then else statement get executed 

// 3. What is nested if?
// nested if used when we have more then 1 condition to check . 

// 4. Why is break used in switch?
// to stop the execution from continuing into next CSSNamespaceRule. 

// 5. What is the purpose of default in switch?
// when no cases match then default get executed. 

// Leap Year 
let year = 2020;
if(year%400===0){
    console.log("It is a leap year")
}
else if(year%100===0){
    console.log("It is not a leap year")
}
else if(year%4===0){
    console.log("It is a leap year")
}
else{
    console.log("It is not a leap year")
}


// Challenge 1 — Find the largest number 
// let a = 12;
// let b = 45;
// let c = 30;
// if (a >= b && a >= c){
//     console.log(a)
// }
// else if(b >= a && b >= c){
//     console.log(b)
// }
// else{
//     console.log(c)
// }


// Challenge 2 — Check eligibility
// let age = 20;
// let hasLicense = true;
// Print "Eligible" only when age is at least 18 AND hasLicense is true. Otherwise print "Not Eligible".
let age = 20;
let hasLicense = true;
if (age>=18 &&  hasLicense == true){
    console.log("Eligible")
}
else{
    console.log("Not Eligible")
}

// Challenge 3 — Grade range
// Write only the condition for checking whether marks are between 75 and 89, inclusive.
// if (marks>=75 && marks<=89){

// }

// Challenge 4 — Dry run
// What will this code print, and why?
// let x = 10;

// if (x > 5) {
//     if (x < 15) {
//         console.log("A");
//     } else {
//         console.log("B");
//     }
// } else {
//     console.log("C");
// }

// output : A
// this will print A because first of all it checks the if condition that is 10 > 5 which is true then it will move forword if nested loop which says if 10 < 15 which is also true so the statement under nested if condition gets executed that is "A". 



// Q1. Find the second-largest number
// let a = 10;
// let b = 30;
// let c = 20;
// Expected output: 20
// Try handling equal numbers too. Don't use sort().

let a = 10;
let b = 30;
let c = 20;
let secondLargest;

if ((a >= b && a <= c) || (a >= c && a <= b)) {
  secondLargest = a;
} else if ((b >= a && b <= c) || (b >= c && b <= a)) {
  secondLargest = b;
} else {
  secondLargest = c;
}

console.log("Second largest:", secondLargest);



// Q2. Electricity bill calculator

// Suppose the units are:
// - Up to 100 units: ₹5 per unit
// - 101–200 units: ₹7 per unit
// - Above 200 units: ₹10 per unit
// For this exercise, use a single rate based on the total units. For example, 150 units means 150 × ₹7.

// Find the bill using if...else if...else.
let unit = 150;
if(unit >= 0 && unit<=100){
    console.log("Bill :", unit*5)
}
else if(unit >= 101 && unit <=200){
    console.log("Bill :", unit*7)
}
else(
    console.log("Bill :", unit*10)
)


// Q3. Predict the output
// let num = 15;

// if (num % 3 === 0 && num % 5 === 0) {
//     console.log("Both");
// }
// else if (num % 3 === 0) {
//     console.log("Three");
// }
// else if (num % 5 === 0) {
//     console.log("Five");
// }
// else {
//     console.log("None");
// }


// Explain why that output is printed.
// the output would be "both" because the if statement is excuted because both conditions are true . 