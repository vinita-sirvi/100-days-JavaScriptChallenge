// 1. Revision – Day 1 (20 minutes)
// Before learning something new, answer these five questions without looking at your notes.
// 1. What is a variable?
// Variable used to store data 

// 2. Difference between let and const?
// let used when we need to change value and const cannot able to change the value 

// 3. What is the output?
// 20
// 10
// let a = 10;
// let b = a;
// a = 20;

// console.log(a);
// console.log(b);

// 4. What is destructuring assignment?
// destructuring assiggnment is basically used to replace value without any third variable 

// 5. Which keyword would you use if a variable's value needs to change?
// we use let keyword

// Hands-on coding – Today's main project (60 minutes)
// let num1 = prompt("Enter first number:");
// let num2 = prompt("Enter second number:");

// console.log(num1);
// console.log(num2);
// console.log(typeof num1);
// console.log(typeof num2);

// let c = Number(num1);
// let d = Number(num2);

// console.log("Addition : ", c+d);
// console.log("Subtraction : ", c-d);
// console.log("Multiplication : ", c*d);
// console.log("Division : ", c/d);



// Independent coding challenges (40 minutes)
// Create another section in your file and solve these 10 questions.

// Level 1 – Basic
// 1. Create five variables containing String, Number, Boolean, Null and Undefined values. Print their types using typeof.
let string = "Vini";
let numberValue = 20;
let booleanValue = true;
let nothing = null;
let undefinedValue;
console.log(typeof string);
console.log(typeof numberValue);
console.log(typeof booleanValue);
console.log(typeof nothing);
console.log(typeof undefinedValue);

// 2. Convert "150" into a number and print its type.

// let num = "150";
// let a = Number(num);
// console.log(a);


// // 3. Convert 250 into a string and print its type.
// let str = 250;
// let b = String(str);
// console.log(b);

// 4. Check the result of Boolean(0), Boolean(1), Boolean("") and Boolean("JavaScript").
console.log(Boolean(0))
console.log(Boolean(1))
console.log(Boolean(""))
console.log(Boolean("JavaScript"))


// Level 2 – Intermediate

// 5. Predict the output:
// let a = "20";
// let b = "10";

// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// Output:
// 2010
// 10
// 200

// 6. Convert the following strings into numbers and calculate their sum: 
let x = "45";
let y = "55";
let sum = Number(x) + Number(y)
console.log("Sum :", sum)

// 7. Find the output and explain:
let a = 10;
let b = "5";

console.log(a + b);
console.log(a - b);
console.log(typeof (a + b));
// here the output will be 105, 5 and then string beacuse a is 10 which is number and b is a string so when we add number and string it becomes string. 

// Level 3 – Logic building
// 8. Create a product price and quantity using strings. Convert them into numbers and calculate the total bill.
let price = "2000";
let quantity = "2";
let bill = Number(price)*Number(quantity)
console.log("Total Bill: ", bill)
// here we create values using string after that converting it into number with multiplication of price and quantity for total billing

// 9. Take two numeric strings and calculate their average after conversion.
let l = "20";
let k = "30";
let addition = Number(l)+Number(k)
console.log("Average :", addition/2)
// here i take 20 and 30 values as a string and then i add both the value by converting it into number and after that i calulate average by total sum/2.

// 10. Predict the output without running:
// output :
// 120
// 120
// Number
// String

// let a = "100";
// let b = 20;
// let c = Number(a) + b;
// let d = String(c);

// console.log(c);
// console.log(d);
// console.log(typeof c);
// console.log(typeof d);


// Explain every output.

// 8. Interview preparation (10 minutes)
// Try answering these questions in your own words:
// 1. What are primitive and non-primitive data types?
// Primitive data types are Number, string , boolean, null, undefined and non-primitive data types are Array, Object and function 

// 2. What is the difference between null and undefined?
// null basically defined unintentinally and undefined basically defined intentionally. 

// 3. What does typeof do?
// typeof checks the data type of variable . 

// 4. Difference between implicit and explicit type conversion?
// implicit type conversion converts values automatically and explicit type conversions used Number(), String() etc to change the type . 


// 5. What is the difference between Number() and String()?
// Number() converts the string into the Number and String() converts the number or boolean into the String. 

// 6. Why does "10" + 20 produce "1020"?
// because here 10 is string and 20 is number and the operation is addition so here 10 and 20 can became 1020. 

// 7. What is NaN?
// NaN is the falsy numberValue. 

// 8. Why does typeof null return "object"?     
// because null has the object datatype 