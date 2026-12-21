// Guided practice – Your first question
// Predict the output of this code:
// let fruits1 = ["Apple", "Mango"];
// let fruits2 = ["Banana", "Orange"];
// let allFruits = [...fruits1, ...fruits2];
// console.log(allFruits);

// Answer these questions:
// 1. What will be the output?
// ["Apple", "Mango", "Banana", "Orange"]
// 2. Which fruits will appear first?
// "Apple", "Mango"
// 3. Why are we using ... before fruits1 and fruits2?
// to combine both arrays 
// 4. Will the original arrays fruits1 and fruits2 change?
// no original array cannot be change 


// Your practice question
// Predict the output:
// let numbers = [5, 10, 15];
// let copiedNumbers = [...numbers];
// copiedNumbers.push(20);
// numbers.push(25);
// console.log(numbers);
// console.log(copiedNumbers);


// Answer these:
// 1. What is the output of numbers?
// [5,10,15,25] 
// 2. What is the output of copiedNumbers?
// [5, 10, 15, 20] 
// 3. Why doesn't adding 20 to copiedNumbers affect numbers?
// because it creates new array by spread operator . 
// 4. Are these two arrays the same array or separate arrays?
// they both arrays are seprate arrays . 




// Practice question
// What will be the output?
// let student = {
//     name: "Amit",
//     age: 22,
//     city: "Pune"
// };
// let updatedStudent = {
//     ...student,
//     age: 23
// };
// console.log(updatedStudent);
// console.log(student);

// Tell me both outputs:
// 1. updatedStudent
// 2. student
// {
//     name: "Amit",
//     age: 23,
//     city: "Pune"
// };
// {
//     name: "Amit",
//     age: 22,
//     city: "Pune"
// };
// Also explain why the age values are different.
// because the updatedStudent variable update the age . 


// Next practice: Object spread and property overriding
// Predict the output:
// let product = {
//     name: "Laptop",
//     price: 50000,
//     brand: "Dell"
// };

// let updatedProduct = {
//     ...product,
//     price: 45000,
//     discount: "10%"
// };

// console.log(updatedProduct);
// console.log(product);
// Tell me both outputs and explain why the original price remains unchanged.
// {
//     name: "Laptop",
//     price: 45000,
//     brand: "Dell",
//     discount:"10%" 
// };
// {
//     name: "Laptop",
//     price: 50000,
//     brand: "Dell"
// };
// because we are just updating it into the updatedProduct so it does not change the original object . 



// Rest Parameters with calculations
// Look at this example:
// function calculateTotal(...prices) {
//     let total = 0;
//     for (let i = 0; i < prices.length; i++) {
//         total = total + prices[i];
//     }

//     console.log(total);
// }

// calculateTotal(100, 200, 300);
// Your task:
// 1. What will be the output?
// 600
// 2. What will be stored inside prices?
// [100, 200, 300] 
// 3. Why are we using prices.length in the loop?
// to get the index of the particular value of the array . 
// Try answering all three.




// Rest parameter with fixed arguments
// Study this code:
// function studentDetails(name, ...subjects) {
//     console.log("Name:", name);
//     console.log("Subjects:", subjects);
// }

// studentDetails("Priya", "JavaScript", "Python", "SQL");
// Your task:
// 1. What will be printed for name?
// Priya 
// 2. What will be stored inside subjects?
// "JavaScript", "Python", "SQL" 
// 3. Why doesn't "Priya" get included in the subjects array?
// because it declare before the rest operator 
// Try explaining in your own words.





// . Your understanding test
// Let's check whether you can identify the operator independently.

// For each example, tell me whether ... is Spread or Rest and explain why.

// Q1.
// let numbers = [10, 20, 30];
// let newNumbers = [...numbers];
// Spread 
// because it expands the element of arrays . 

// Q2.
// function total(...prices) {
//     console.log(prices);
// }
// rest
// because it collects arguments into an array 

// Q3.
// let first = [1, 2];
// let second = [3, 4];

// let result = [...first, ...second];
// Spread 
//  because it expands the element of both the arrays .

// Q4.
// function greet(firstName, ...otherNames) {
//     console.log(otherNames);
// }
// Rest 
// collecting argument into an array . 
// Take your time. Answer all four in your own words. We'll review each explanation before moving to JavaScript Modules.


