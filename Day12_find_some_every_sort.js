// Revision questions
// Q1. Predict the output:
// let numbers = [10, 20, 30, 40];
// console.log(numbers.length);
// console.log(numbers[2]);
// Output : 4
// 30

// Q2. What is the difference between map() and filter()?
// Map() function used to transform value and filtered() used to filter array on certain conditions. 

// Q3. Predict the output:
// let numbers = [5, 10, 15];
// let result = numbers.reduce(function(sum, current) {
//     return sum + current;
// }, 0);
// console.log(result);
// 30


// Q4. How do you access the price of a product object?
// let product = {
//     name: "Laptop",
//     price: 50000
// };
// product.price




// Your first hands-on exercise
// Try this yourself.
// Given:
// let employees = [
//     { id: 1, name: "Amit", salary: 25000 },
//     { id: 2, name: "Priya", salary: 40000 },
//     { id: 3, name: "Rahul", salary: 30000 },
//     { id: 4, name: "Sneha", salary: 50000 }
// ];
// Task: Use find() to find the employee whose salary is exactly 30000.
// Expected output:
// { id: 3, name: "Rahul", salary: 30000 }
// Hints:
// 1. Start with employees.find().
// 2. Use a callback function.
// 3. Access the salary using employee.salary.
// 4. Return the comparison condition.
// Write the code yourself and send it here. We'll dry-run your solution together before moving to some().
let employees = [
    { id: 1, name: "Amit", salary: 25000 },
    { id: 2, name: "Priya", salary: 40000 },
    { id: 3, name: "Rahul", salary: 30000 },
    { id: 4, name: "Sneha", salary: 50000 }
];
let employee = employees.find(function(emplo){
    return emplo.salary===30000
})
console.log(employee)


// Your practice task
// Use the same employees array.
// Question: Check whether at least one employee has a salary greater than ₹45,000.
// Expected output:
// true
// Write the code using some(). I'll check your logic before we move to every().
let greater_sal = employees.some(function(salary){
    return salary.salary > 45000
})
console.log(greater_sal)


// our practice task
// Use the employees array.
// Question: Check whether every employee has a salary greater than ₹20,000.
// Expected output:
// true
// Write your code using every().
let salary = employees.every(function(sal){
    return sal.salary > 20000
})
console.log(salary)



// Employee sorting
// Use our existing employees array.
// Task: Sort employees by salary in ascending order (lowest salary to highest salary).
// Expected order:
// [
//     { id: 1, name: "Amit", salary: 25000 },
//     { id: 3, name: "Rahul", salary: 30000 },
//     { id: 2, name: "Priya", salary: 40000 },
//     { id: 4, name: "Sneha", salary: 50000 }
// ]
// Hint: Since employees are objects, access their salaries inside the compare function.
// Try writing the code yourself.
let ascending = employees.sort(function(a, b){
    return a.salary - b.salary 
})
console.log(ascending)

// Descending order
// Now sort the same employees from highest salary to lowest salary.
// Expected order:
// 1. Sneha – 50000
// 2. Priya – 40000
// 3. Rahul – 30000
// 4. Amit – 25000
// Your task: Change only the comparator logic in your previous code.
// Try it yourself!

let descending = employees.sort(function(a, b){
    return b.salary - a.salary 
})
console.log(descending)



// Workbook exercise
// Your workbook task is: Filter and sort employee records.
// Let's combine what you've learned.
// Given:
// let employees = [
//     { id: 1, name: "Amit", salary: 25000 },
//     { id: 2, name: "Priya", salary: 40000 },
//     { id: 3, name: "Rahul", salary: 30000 },
//     { id: 4, name: "Sneha", salary: 50000 },
//     { id: 5, name: "Neha", salary: 20000 }
// ];
// Task 1: Use filter() to select employees whose salary is greater than or equal to ₹30,000.
// Task 2: Sort those selected employees by salary in ascending order.
// Expected employee order:
// 1. Rahul — ₹30,000
// 2. Priya — ₹40,000
// 3. Sneha — ₹50,000
let employees1 = [
    { id: 1, name: "Amit", salary: 25000 },
    { id: 2, name: "Priya", salary: 40000 },
    { id: 3, name: "Rahul", salary: 30000 },
    { id: 4, name: "Sneha", salary: 50000 },
    { id: 5, name: "Neha", salary: 20000 }
];
let emp_salary = employees1.filter(function(salary){
    return salary.salary >= 30000
})
console.log(emp_salary)
let Selected_asc = emp_salary.sort(function(a , b){
    return a.salary - b.salary
})
console.log(Selected_asc)



// Final interview check
// Before we mark Day 12 complete, answer these four questions in your own words.
// Q1. What is the difference between find() and filter()?
// find the first element that satisfies a given condition. . filter() used to get all the values which satisfied the condition .  

// Q2. What does some() return if at least one element satisfies the condition?
// it return true . 

// Q3. What is the difference between these two?
// a.salary - b.salary -- it gives the output value in ascending order.
// b.salary - a.salary - it gives the output in desending order.

// Q4. Does sort() modify the original array or create a new array?
// sort create the new array without chaning original array . 

// After your answers, we'll finish Day 12 and move to Day 13: Scope, Hoisting and Closures.