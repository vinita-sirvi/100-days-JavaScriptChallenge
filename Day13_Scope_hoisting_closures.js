// 1. Revision — Warm-up
// Before learning something new, let's revise functions and variables.
// Q1. Predict the output:
// function add(a, b) {
//     return a + b;
// }
// let result = add(10, 20);
// console.log(result);
// 30




// Q2. What is the difference between a variable declared using let inside a function and a variable declared outside the function?
// variable wich declares outside the function can be accessible anywhere . the variable which declares inside the function can be accessed only within the function . 



// our first scope practice
// Study this code carefully:
// let a = 100;
// function test() {
//     let b = 200;
//     if (true) {
//         let c = 300;
//         console.log(a);
//         console.log(b);
//         console.log(c);
//     }
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// test();
// console.log(a);
// console.log(b);

// Your task: Don't run the code yet.
// Answer these questions:
// 1. Which variables can be accessed inside the if block?
// All three variables that is a , b and c . 

// 2. Can c be accessed after the if block but still inside test()?
// no c cannot be accessed after the if block . 

// 3. Can b be accessed outside the test() function?
// nop b cannot access outside the test() function .

// 4. Can a be accessed inside the function?
// yes a is access inside the function. 

// 5. Which lines will cause a ReferenceError?
// console.log(b); this will call referenceError. 



// our next practice
// Predict the output:
// let x = 100;
// function outer() {
//     let x = 200;
//     function inner() {
//         let x = 300;
//         console.log(x);
//     }
//     inner();
//     console.log(x);
// }
// outer();
// console.log(x);

// Questions:
// 1. What are the three output values, in order?
// 300
// 200
// 100

// 2. Why doesn't JavaScript print 100 every time?
// because the value of x getting updated in every function and this follows the scope chain . 

// See another version
// 300
// 200
// 100


// Your first hoisting question
// What will be the output of this code?
// console.log(a);
// var a = 50;
// console.log(a);
// output : undefined
// 50 

// undefined Because the var declaration is processed before execution, but its assignment (10) happens at its original line. 
// Tell me both outputs and explain why. We'll understand this case before moving to let and const.


// Your next question
// What happens when you execute this code?
// console.log(a);
// let a = 100;
// console.log(a);
// Tell me:
// 1. What happens at the first console.log(a)?
// Correct answer: ReferenceError.
// Why?
// With let, JavaScript knows that variable a exists, but it has not been initialized yet.
// The period between entering the scope and reaching the variable's declaration is called the Temporal Dead Zone (TDZ).
// 2. Does the second console.log(a) execute?
// No. Because the first console.log(a) throws a ReferenceError, execution stops.
// Therefore, 100 is never printed.




// Your next practice question
// Predict the output:
// console.log(a);
// const a = 200;
// console.log(a);
// Will it print undefined, 200, or throw a ReferenceError?
// throw a ReferenceError because in const JavaScript knows that variable a exists but it has not been initialized yet . 

// And will the second console.log() execute?
// nop because the first log throws a ReferenceError so the execution stop . 



// Your next question
// Predict the output:
// sayHello();
// function sayHello() {
//     console.log("Welcome to JavaScript!");
// }
// sayHello();
// What will happen, and why? Explain both function calls.
// Welcome to JavaScript!
// Welcome to JavaScript!
// Because JavaScript hoists function declarations along with their function definitions.
// This means you can call a function declaration before its position in the code.


// Your next question
// Compare these two:



// One question before we move to closures.
// What will happen here?
// var greet = function() {
//     console.log("Hello JavaScript");
// };
// greet();
// it will work because here greet() is called after the initialization 
// Will it work or throw an error? Explain why.


// One final hoisting practice question
// Predict the output:

// console.log(typeof greet);
// var greet = function() {
//     console.log("Hello");
// };
// console.log(typeof greet);
// undefined
// function
// What will the first and second typeof return?



// Day 13 — Part 3: Closures



// Your turn — Check your understanding
// Predict the output of this code:
// function outer() {
//     let number = 100;

//     function inner() {
//         console.log(number);
//     }

//     return inner;
// }

// let myFunction = outer();

// myFunction();
// myFunction();
// Answer these three questions:
// 1. What will be printed?
// 100
// 100  

// 2. Has outer() finished executing before myFunction() is called?
// yes it finished executing when myFunction is called . 

// 3. How can myFunction() still access number after outer() has finished?
// because for closures . 


// function outer() {
//     let count = 0;
//     function inner() {
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// let counter = outer();
// counter();
// counter();
// counter();
// Your next question
// Why does the output become 1, 2, 3 instead of printing 1, 1, 1 every time?
// because in inner loop count is getting updated and the inner function doesn't just remember the variable. It can also modify its value!



// Now let's test one important closure concept
// Consider this code:
// function createCounter() {
//     let count = 0;
//     function increment() {
//         count++;
//         console.log(count);
//     }
//     return increment;
// }
// let counter1 = createCounter();
// let counter2 = createCounter();
// counter1();
// counter1();
// counter2();
// counter1();
// counter2();

// Your task: Predict the output, line by line.
// Hint: Every time createCounter() executes, it creates a new count variable in a separate lexical environment.
// 1
// 2
// 1
// 2
// 2






// Mini practice — Check your understanding
// Before building the workbook counter, predict this:
// function createCounter() {
//     let count = 5;
//     return function() {
//         count += 2;
//         console.log(count);
//     };
// }
// let myCounter = createCounter();
// myCounter();
// myCounter();
// myCounter();
// What will be the three outputs?
// 7
// 9
// 11

// Explain how count changes after each call.
// at the time of initialization count if 5 as when it calls 1st time count is modify by +2 that is 7 
// . in second call it again modify by +2 then it us 9 and in 3rd call it modify and became 11


// Workbook exercise: Build a counter using closures
// Day 13 practical task
// Expected outcome: Explain lexical scope and closure.

// First, let's build it together step by step.
// Step 1 — Create the outer function
// Your first task is to write a function named createCounter.

// Inside it:
// 1. Declare a variable named count.
// 2. Initialize count with 0.

function createCounter() {
    let count = 0;
    function increment(){
        count+=1
        console.log(count)
    }
    return increment
}
let counter1 = createCounter();
let counter2 = createCounter();

counter1();
counter1();
counter2();
counter1();
counter2();
// output : 1

// Your task: Predict the output of all three calls and explain why the count doesn't reset to zero.
// Take your time!
// output: 
// 1
// 2
// 3
// Your task: Predict the five outputs in order. 
