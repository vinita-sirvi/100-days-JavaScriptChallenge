// Exercise 1 — Arithmetic
let a = 25;
let b = 10;
console.log("Addition : ", a+b);
console.log("Subtraction : ", a-b);
console.log("Multiplication : ", a*b);
console.log("Division : ", a/b);
console.log("Remainder : ", a%b);


// Exercise 2 — Comparisons
let x = 20;
let y = "20";

console.log(x == y);
console.log(x === y);
console.log(x != y);
console.log(x !== y);
console.log(x > 10);

// output: true
// false
// false
// true
// true

// Exercise 3 — Assignment operators

// Start with let marks = 50;

// Perform these operations in order:
// 1. Add 10.
// 2. Subtract 5.
// 3. Multiply by 2.
// 4. Divide by 5.
// What is the final value?

let marks= 50;

marks += 10;
marks -= 5;
marks *= 2;
marks /= 5;

console.log(marks);
// let finalVal = marks + 10 - 5 *2 / 5
// console.log(finalVal)

// output : 52 

// Exercise 4 — Marks calculator

// Build your own calculator using five subjects:
// - Take marks using prompt().
// - Convert every input using Number().
// - Calculate total marks.
// - Calculate percentage.
// - Display both results.
// Also print the data type of your total and percentage.

// let maths = prompt("Enter maths marks");
// let science = prompt("Enter science marks");
// let history = prompt("Enter history marks");
// let hindi = prompt("Enter hindi marks");
// let english = prompt("Enter english marks");
// let total = Number(maths) + Number(science) + Number(history) + Number(hindi) + Number(english);
// let percentage = total/500 * 100;
// console.log("Total marks : ", total);
// console.log("Percentage : ", percentage);
// console.log(typeof total);
// console.log(typeof percentage);

// 5. Interview questions
// Try answering in your own words:
// 1. What is the difference between == and ===?
// == is the loose euality operator and === is the strictly euality operator 

// 2. What does the % operator do?
// it basically gives the remainder 

// 3. What is the difference between && and ||?
// && it is AND operator wwhich we used when we need both conditions should be true and || it is OR operator which we used when atlest one condition must be true. 

// 4. What does a += 5 mean?
// ie means a = a + 5

// 5. What will 10 % 4 return?
// it will return 2 