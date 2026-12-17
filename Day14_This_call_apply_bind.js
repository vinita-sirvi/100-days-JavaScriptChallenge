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



// One more understanding check
// Don't write code yet. Just predict the output.
// let student = {
//     name: "Aarav"
// };
// let teacher = {
//     name: "Meera"
// };
// function showDetails() {
//     console.log(this.name);
// }
// student.show = showDetails;
// teacher.show = showDetails;
// let anotherFunction = student.show;
// anotherFunction();
// teacher.show();
// Answer these three questions:
// 1. What will the first output be?
// Typeerror

// 2. What will the second output be?
// Meera

// 3. Why doesn't anotherFunction() behave like student.show()?
// function calling is wrong
// Hint: Pay close attention to how the function is called, not where it was originally stored.



// Let's test your understanding again
// Predict the output of these calls:
// let car = {
//     brand: "BMW"
// };
// let bike = {
//     brand: "Honda"
// };
// function showBrand() {
//     console.log(this.brand);
// }
// car.show = showBrand;
// bike.show = showBrand;
// car.show();
// let test = bike.show;
// bike.show();
// test();

// Answer these:
// 1. What does car.show() print?
// BMW 
// 2. What does bike.show() print?
// Honda 
// 3. What does test() print, assuming strict mode?
// TypeError 
// 4. Does copying a function into test preserve the original object's this?
// nop it does not preserves the original objects. 



// Let's check your understanding of one more situation
// What happens when we explicitly call the same function using a different object?
// let person1 = {
//     name: "Aarav"
// };
// let person2 = {
//     name: "Meera"
// };
// function introduce() {
//     console.log(this.name);
// }
// person1.introduce = introduce;
// person2.introduce = introduce;
// person1.introduce.call(person2);

// Before we study call() formally, predict:
// 1. What will be the output?
// Aarav
// Meera
// Meera
// 2. Why will it print that name?
// because it calls person2 
// 3. Normally, person1.introduce() uses which object as this? 
// it uses introduce object
// This example gives us a natural starting point for understanding call().


