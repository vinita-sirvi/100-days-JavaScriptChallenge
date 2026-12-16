// Your first practice — Predict the output
// Don't execute the code yet. Dry-run it yourself.
// let employee = {
//     name: "Neha",
//     salary: 30000,
//     details: function() {
//         console.log(this.name);
//         console.log(this.salary);
//     }
// };
// employee.details();

// Answer these two questions:
// 1. What will be the first output? 
// Neha 
// 2. What will be the second output, and why?
// 30000 
// because this.salary refers to employee.salary
// Explain in your own words: What does this refer to when employee.details() is called?
// this refers to employee.name and employee.salary . 



// Next practice — What happens when the calling object changes?
// Dry-run this code:
// let user1 = {
//     name: "Rahul"
// };
// let user2 = {
//     name: "Priya"
// };
// function sayName() {
//     console.log(this.name);
// }
// user1.sayName = sayName;
// user2.sayName = sayName;
// user1.sayName();
// user2.sayName();
// Your task: Tell me:
// 1. What is the first output?
// Rahul 
// 2. What is the second output?
// Priya
// 3. Why does the same function print two different names?
// when user1.sayName() runs this refers to user1. 
// when user2.sayName() runs this refers to user2.
// Take your time. We'll understand this before moving to call().
