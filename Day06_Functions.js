// Exercise 1 — Basic function practice
// Create functions for:
// 1. Find the square of a number.
// 2. Find the cube of a number.
// 3. Check whether a number is even or odd.
// 4. Find the larger of two numbers.
// 5. Calculate the area of a rectangle.
// Use parameters and return wherever appropriate.
function square(num){
    return num*num;
}
function cube(num){
    return num*num*num
}
function Even_odd(num){
    if(num%2==0){
        return "Even"
    }
    else{
        return "Odd"
    }
}
function larger_num(a, b){
    if(a>b){
        return a
    }
    else if(b>a){
        return b 
    }
    else{
        return "Both have equal values"
    }
}
function area(l ,b){
    return l*b;
}
console.log(square(5))
console.log(cube(2))
console.log(Even_odd(4))
console.log(larger_num(4, 2))
console.log(area(5, 10))


// Exercise 2 — Sum of three numbers
// Create a function that accepts three numbers and returns their sum.
// Example:
// sumOfThree(10, 20, 30);
// Expected output:
// 60
function sumOfThree(a, b , c){
    return a+b+c
}
console.log(sumOfThree(10, 20, 30))




// Exercise 3 — Factorial using a function
// Remember Day 5?
// We calculated factorial using loops.
// Now convert that logic into a function.
// Example:
// factorial(5);
// Expected output:
// 120
// Also test factorial(0).
function factorial(num){
    let fact = 1;

    for(let i = 1; i<=num; i++){
        fact = fact*i;
    }
    return fact
}
console.log("factorial : ", factorial(0))


// Exercise 4 — Even digit sum using a function
// Remember your previous challenge?
// Find the sum of all even digits in a number.
// Example:
// sumEvenDigits(123456);
// Expected output:
// 12
// Use the % 10 and Math.floor() logic you learned on Day 5.
function sumEvenDigits(num){
    let sum = 0
    while(num > 0){
        let digit = num % 10
        if(digit % 2 == 0){
            sum = sum + digit
        }
        num = Math.floor(num/10)
    }
    return sum
}
console.log(sumEvenDigits(12345678))



// Exercise 5 — Calculator using functions
// Exact workbook exercise
// Build a calculator with four separate functions:
// - Addition
// - Subtraction
// - Multiplication
// - Division
// Use two input numbers and handle division by zero.
function add(a, b){
    return a+b
}
function subtract(a, b){
     return a- b
}
function multiplicate(a, b){
    return a * b
}
function divide(a,b){
    if(b === 0){
        return "Cannot divide by 0"
    }
    return a/b;
}
let a = 50
let b = 0
console.log("Addition :", add(a,b))
console.log("Subtraction :", subtract(a,b))
console.log("Multiplication :", multiplicate(a,b))
console.log("Division :", divide(a,b));


// Exercise 6 — New problem-solving challenge
// Create a function that counts the number of digits in a given number.
// Example:
// countDigits(5832);
// Expected output: 4
// Additional tests:
// - countDigits(7) → 1
// - countDigits(0) → 1
// Try solving this using your Day 5 loop logic.
function countDigits(num){
    let count = 0;
    if(num == 0){
        return 1
    }
    else{
        while(num > 0){
            num = Math.floor(num/10);
            count ++;
        }
    }
    return count
}
console.log("Counts :", countDigits(0))



// 12. Interview questions
// Try answering these in your own words:
// 1. What is a function in JavaScript?
// function is basically a reusable block of code which perform particular TaskController. 

// 2. What is the difference between parameters and arguments?
// parameters have variables which receives input and arguments passed actual values . 

// 3. What is the difference between return and console.log()?
// return basically returns the value to the place where function is callled console.log print the value in console. 

// 4. Can a function return more than one value directly?
// JavaScript functions return one value. However, that value can be an array or object containing multiple values. 

// 5. What happens when a function has no return statement?
// when a function has no return statement it return the undefined  

// 6. What is the difference between a function declaration and a function expression?
// function declaration directly declare the function with its name ...example : function add(num1, num2) {
//     return num1 + num2;}
// console.log(add(5, 6)); , where function expression uses const variable...Even_odd..example : const add = function(num1, num2) {
//     return num1 + num2;};
// console.log(add(6,5));

// 7. What is an arrow function?
// it is also a type of function which uses arrow => to declare the function ..example:
// const add = (num1, num2) => {
//     return num1 + num2;
// };
// console.log(add(6, 5));





// One additional logic challenge
// This is a new function-based problem.
// Find the largest digit in a number.
// Example:
// largestDigit(5832);
// Expected output: 8
// Hints:
// 1. Extract the last digit using % 10.
// 2. Store the largest digit found so far.
// 3. Compare the extracted digit with the stored largest digit.
// 4. Remove the last digit using Math.floor().
// 5. Repeat until the number becomes zero.
function largestDigit(num){
    let largest = 0
    while(num>0){
        let digit = num % 10
        if(digit > largest){
            largest = digit
        }
        num = Math.floor(num /10)
    }
    return largest
}
console.log(largestDigit(5823))