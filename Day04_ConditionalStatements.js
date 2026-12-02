// Exercise 1 — Positive, negative or zero

// Create a variable num.
// - If greater than 0 → Positive
// - If less than 0 → Negative
// - Otherwise → Zero

let num = -23;
if(num>=0){
    console.log("Positive")
}
else if(num<=0){
    console.log("Negative")
}
else{
    console.log("0")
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
// if(a>=b){
//     console.log(a)
// }
// else if(b>=c){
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

let a = 20;
let b = 10;
let operator = "+";
switch (operator) {
    case "+" :
        console.log(a+b);
        break;
    case "-" :
        console.log(a-b);
        break;
    case "*" :
        console.log(a*b);
        break;
    case "/" :
        console.log(a/b);
        break;
    default:
        console.log("Invalid Operator");

}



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

let marks = prompt("Enter marks");
marks = Number(marks);
if(marks>=90){
    console.log("Grade A")
}
else if(marks>=75){
    console.log("Grade B")
}
else if(marks>= 60){
    console.log("Grade C")
}
else if(marks>=40){
    console.log("Grade D")
}
else{
    console.log("Fail")
}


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