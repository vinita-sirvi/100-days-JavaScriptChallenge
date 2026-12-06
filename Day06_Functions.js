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
    else{
        return b 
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