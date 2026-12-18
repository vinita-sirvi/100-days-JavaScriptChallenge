// Your first practice question
// Don't write code yet. First, predict the output.
// let fruits = ["Apple", "Mango", "Banana"];

// let [first, second, third] = fruits;

// console.log(first);
// console.log(second);
// console.log(third);


// Answer these questions:
// 1. What will be the first output?
// Apple
// 2. What will be the second output?
// Mango 
// 3. What will be the third output?
// Banana 
// 4. Which array index gets assigned to second?
// [1 ]
// Take your time. We'll understand array destructuring properly before moving to object destructuring.

// Practice question
// Predict the output:
// let colors = ["Red", "Green", "Blue", "Yellow"];

// let [first, , third, fourth] = colors;

// console.log(first);
// console.log(third);
// console.log(fourth);


// Answer:
// 1. What is the first output?
// Red 
// 2. What is the second output?
// Blue 
// 3. What is the third output?
// Yellow 
// 4. Which color was skipped?
// Green 


// Partial destructuring
// What happens if we create fewer variables than the number of array elements?
// let numbers = [10, 20, 30, 40, 50];
// let [a, b] = numbers;
// console.log(a);
// console.log(b);

// Your turn:
// 1. What is the value of a?
// 10 
// 2. What is the value of b?
// 20
// 3. What happens to 30, 40, and 50?
// it basically partially destructured so we have to declare another variable for it . 



// Your practice question
// Predict the output:
// let fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];
// let [first, ...others] = fruits;
// console.log(first);
// console.log(others);

// Tell me:
// 1. What is the value of first?
// Apple 
// 2. What is the value of others?
// Mango
// Banana
// Orange 
// Grapes
// 3. Is others an array or a string?
// Array 




// Example:
// let numbers = [10, 20];

// let [a, b, c] = numbers;

// console.log(a);
// console.log(b);
// console.log(c);

// Your turn:
// 1. What is the value of a?
// 10
// 2. What is the value of b?
// 20
// 3. What is the value of c?
// undefined 
// 4. Why do you think c gets that value?
// because c is not defined here 


// Your practice question
// Predict the output:
// let colors = ["Red", "Blue"];

// let [first, second, third = "Green"] = colors;

// console.log(first);
// console.log(second);
// console.log(third);


// Answer these:
// 1. What is first?
// Red 
// 2. What is second?
// Blue 
// 3. What is third?
// Green 
// 4. Why does third get that value?
// the corresponding array value is undefined that is why we assign Green 


// Quick understanding check
// Predict the output:
// let values = [100, undefined, null];

// let [a = 10, b = 20, c = 30] = values;

// console.log(a);
// console.log(b);
// console.log(c);


// What will be the output of a, b, and c?
// 100
// 20
// null



// One final practice question
// let user = ["Vinita", undefined, null];
// let [name = "Guest", city = "Pune", country = "India"] = user;
// console.log(name);
// console.log(city);
// console.log(country);

// Predict all three outputs and explain why country gets that value.
// Vinita
// Pune
// null



// Your first object destructuring question
// Predict the output:
// let employee = {
//     name: "Rahul",
//     salary: 30000,
//     department: "IT"
// };
// let { name, department } = employee;
// console.log(name);
// console.log(department);

// Tell me:
// 1. What is the output of name?
// Rahul
// 2. What is the output of department? 
// IT
// 3. Why don't we need to write employee.name and employee.department?
// because it already uses property names . 



// Your turn
// Predict the output:
// let product = {
//     productName: "Laptop",
//     price: 55000,
//     brand: "Dell"
// };
// let { productName: item, price: cost } = product;
// console.log(item);
// console.log(cost);

// Answer these:
// 1. What is the value of item?
// Laptop 
// 2. What is the value of cost?
// 55000 
// 3. Can we directly use productName as a variable after this destructuring? Why or why not?
// we cannot use because its a property name. 



// Your practice question
// Predict the output:
// let employee = {
//     name: "Rahul",
//     salary: undefined,
//     department: null
// };

// let {
//     name = "Guest",
//     salary = 25000,
//     department = "General",
//     city = "Pune"
// } = employee;

// console.log(name);
// console.log(salary);
// console.log(department);
// console.log(city);


// Tell me all four outputs and explain why department doesn't become "General".
// Rahul
// 25000
// null
// Pune
// department does not become General because ita value already set to null. 



// Your practice question
// Predict the output:
// let employee = {
//     name: "Amit",
//     job: {
//         title: "Developer",
//         salary: 45000,
//         location: {
//             city: "Mumbai",
//             country: "India"
//         }
//     }
// };

// let {
//     job: {
//         title,
//         location: { city, country }
//     }
// } = employee;

// console.log(title);
// console.log(city);
// console.log(country);


// Answer these three questions:
// 1. What is the value of title?
// Developer 
// 2. What is the value of city?
// Mumbai 
// 3. What is the value of country?
// India 




// Now let's test whether you can combine the concepts.
// let company = {
//     name: "Google",
//     employee: {
//         name: "Rahul",
//         role: "Software Engineer",
//         address: {
//             city: "Bangalore"
//         }
//     }
// };
// let {
//     name: companyName,
//     employee: {
//         name: employeeName,
//         address: { city: employeeCity }
//     }
// } = company;
// console.log(companyName);
// console.log(employeeName);
// console.log(employeeCity);

// Your turn:
// 1. What is companyName?
// Google 
// 2. What is employeeName?
// Rahul 
// 3. What is employeeCity?
// Bangalore 
// 4. Why do we use different variable names for company.name and company.employee.name?
// because employee is the nested object so for that we use company.employee.name 





// Next: A small independent coding challenge
// Refactor this older JavaScript code using object destructuring and modern syntax.
// let user = {
//     name: "Vinita",
//     age: 22,
//     skills: ["JavaScript", "Python", "SQL"]
// };
// let userName = user.name;
// let userAge = user.age;
// let userSkills = user.skills;
// console.log(userName);
// console.log(userAge);
// console.log(userSkills);

// Your task: Rewrite the code using object destructuring instead of accessing each property separately.

let user = {
    name: "Vinita",
    age: 22,
    skills: ["JavaScript", "Python", "SQL"]
};
let{name, age, skills} = user;
console.log(name);
console.log(age);
console.log(skills)


// Your next challenge
// Try extracting the first and second skills directly while destructuring the object.
let user1 = {
    name1: "Vinita",
    age: 22,
    skills1: ["JavaScript", "Python", "SQL"]
};
let{name1, skills1:[firstSkill, secondSkill]} = user1
console.log(name1);
console.log(firstSkill);
console.log(secondSkill);
// Expected output:
// Vinita
// JavaScript
// Python
// Your task: Use combined object and array destructuring in a single declaration.



// Next challenge: Nested destructuring with default values
// Let's combine the concepts you've learned.
let student = {
    name2: "Vinita",
    marks: {
        javascript: 85,
        python: undefined
    }
};
let{name2, marks:{javascript:jsMarks, pythonMarks=70}} = student
console.log(name2);
console.log(jsMarks);
console.log(pythonMarks);

// Expected output:
// Vinita
// 85
// 70
// Your task: Use nested object destructuring, property renaming, and a default value in a single declaration.


// Knowledge check
// Before completing Day 15, let's test your understanding with three questions.
// Q1. What is the difference between array and object destructuring?
// array uses [] for destructuring and objects uses {} for destrucuturing . 


// Q2. What is the output?
// let data = {
//     name: "Amit",
//     scores: [80, 90, 100]
// };
// let {
//     name: studentName,
//     scores: [first, , third]
// } = data;
// console.log(studentName);
// console.log(first);
// console.log(third);
// Output :
// Amit 
// 80
// 100

// Q3. What is the difference between rest and spread operators (...)?
//  ... in destructuring collects remaining elements (rest).
//  ... in an array literal can expand elements (spread).






// Final workbook task
// Concept revision completed
// Now let's work on the workbook's coding task: Refactor older JavaScript code using modern syntax. The expected outcome is to use modern syntax appropriately. JAVA SCRIPT PLAN.xlsx

// Your final challenge
// Refactor this code using:
// - const where reassignment isn't needed.
// - Object destructuring.
// - Array destructuring.
// - Template literals.
// Original code:
const employee = {
    name: "Vinita",
    age: 22,
    department: "IT",
    skills: ["JavaScript", "Python", "SQL"]
};

const {
    name: employeeName,
    age: employeeAge,
    department: employeeDepartment,
    skills: [firstSkill1, secondSkill1]
} = employee;

console.log(`Employee Name: ${employeeName}`);
console.log(`Employee Age: ${employeeAge}`);
console.log(`Department: ${employeeDepartment}`);
console.log(`Skills: ${firstSkill1}, ${secondSkill1}`);
// Your expected output
// Employee Name: Vinita
// Employee Age: 22
// Department: IT
// Skills: JavaScript, Python


// Your task: Rewrite the entire code using modern JavaScript syntax.

// Take your time. I'll review your code line by line, just like we've been doing throughout our lessons.