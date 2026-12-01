// let StudentName = "Vinita";
// let age = 23;
// const college = "ADYPU"
// let course = "JavaScript";
// console.log("Student :  ", StudentName);
// console.log("Age :  ", age);
// console.log("College :  ", college);
// console.log("Course :  ", course);

// //Update course
// course = "React";
// console.log("Updated Course : " , course)
// let year = "2025";
// let programming = "Java";
// let hours = 3;
// console.log("Graduation Year :", year);
// console.log("Favourite Programming :", programming);
// console.log("Daily Study Hours: ", hours);

// Level 1 – Basic understanding
// 1. Declare your name using let and print it.
// 2. Declare your age using const and print it.
// 3. Declare your city using var and print it.
// 4. Declare two numbers and print their sum.
// 5. Declare your first name and last name separately and print your full name.

let name = "Vini";
console.log("Name :",  name)

const age = 24;
console.log("Age : ", age);

var city = "Pune";
console.log("City :", city);

let num1= 12;
let num2 = 14;
console.log("Sum :", num1+num2);

let firstName = "Vinita";
let lastName = "Choudhary";
console.log("Full Name: ", firstName+" "+ lastName);

// Level 2 – Variable manipulation
// 6. Declare salary = 25000. Increase it to 40000 and print the updated salary.
// 7. Declare marks = 75. Add 10 bonus marks and print the result.
// 8. Declare three variables: a = 10, b = 20, c = 30. Calculate their average.

let salary = 25000;
salary = 40000;
console.log("Updated Salary : ", salary)

let marks = 75;
marks = marks+10;
console.log("Result : ", marks);

let a = 10
let b = 20
let c = 30
let sum = a+b+c
console.log("Average: ", sum/3);

// Level 3 – Logic building
// 9. Swap two variables' values using a third temporary variable.

let a = 10;
let b = 20;
let c = a
a = b;
b = c;
console.log(a);
console.log(b);

// 10. Predict the output before running:
// Output : 50
//          30
let x = 10;
let y = x;

x = 50;
y = y + 20;

console.log(x);
console.log(y);
// because y is previously declared that is x which euals to 10. after that x is 50 and y holds the previouslydeclared value .\


// Answer these three interview questions:
// - What is the difference between let and const?
// let used when we need to reassign values when we used const we cannot able to change the values.


// - What happens if you reassign a const variable?
// it gives the error 


// - Why did we use a third variable in swapping?
// to store the previous variable value which helps in swapping.


let p = 100;
let q = 200;

// Swap p and q without using a third variable.
p = q;
q = 100;

console.log(p); // Expected: 200
console.log(q); // Expected: 100

let x = 5;
let y = 10;
let z = 15;

[x, y, z] = [z, x, y];

console.log(x);
console.log(y);
console.log(z);