// let x = "100";
// let y = 100;
// let z = true;

// console.log(typeof x);
// console.log(typeof y);
// console.log(typeof z);
// let name = "Vinita";
// let age = 23;
// let city = "Pune";
// let isStudent = false;
// let salary = 20000;
// let phone = 1234567890;

// console.log( name);
// console.log( age);
// console.log( city);
// console.log( isStudent);
// console.log( salary);
// console.log( phone);


// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof isStudent);
// console.log(typeof salary);
// console.log(typeof phone);

// let num1 = 50;
// let num2 = 8;
// console.log(num1 + num2);
// console.log(num1 - num2);
// console.log(num1 * num2);
// console.log(num1 / num2);
// console.log(num1 % num2);
// console.log(num1 ** num2);

// console.log(50+25);
// console.log(100-35);
// console.log(20*8);
// console.log(81/9);
// console.log(17%5);
// console.log(3**4);

// let english = 85;
// let maths = 90;
// let science = 88;
// let totalMarks = english + maths + science;
// let averageMarks = totalMarks / 3;
// console.log("Total Marks: " + totalMarks);
// console.log("Average Marks: " + averageMarks);

// let english = 80;
// let maths = 75;
// let science = 90;
// console.log("English : " + english);
// console.log("Maths : " + maths);
// console.log("Science : " + science);
//  let totalMarks = english + maths + science;
// let averageMarks = totalMarks / 3;
// console.log("Total : " + totalMarks);
// console.log("Average : " + averageMarks);

// let age = 23;
// let votingAge = 18;
// console.log(age > votingAge);
// console.log(age >= votingAge);
// console.log(age == votingAge);

// let marks = 42;
// if (marks >= 35){
//     console.log("Pass");
// }

// let marks = 30;
// if (marks >= 35){
//     console.log("Pass");
// }

// let amount = 7000;
// if (amount >= 5000){
//     console.log("Eligible for loan");
// }

// let temperature = 40;
// if (temperature > 35){
//     console.log("It's a hot day");
// }

// let age = 23;
// if (age >= 18){
//     console.log("You are eligible to vote");    
// }

// let marks = 85;
// if (marks >= 35){
//     console.log("Congratulations! You passed.");
// }

// let salary = 45000;
// if (salary >= 30000){
//     console.log("You are eligible for a credit.");
// }

// let age = 20;
// if (age >= 18) {
//     console.log("Adult");   
// }
// else {
//     console.log("Minor");
// }

// let marks = 25;
// if (marks >= 35) {
//     console.log("Pass");
// }
// else {
//     console.log("Fail");
// }

// let num = 10;

// if (num % 2 == 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

// let age = 15;
// if (age >= 18) {
//     console.log("You can vote");
// } else {
//     console.log("You cannot vote");
// }

// let marks = 32;
// if (marks >= 35) {
//     console.log("Pass"); 
// } else {
//     console.log("Fail");
// }

// let num= 18;
// if (num % 2 == 0) {
//     console.log("Even");
// }   
// else {
//     console.log("Odd");
// }

// let studentName = "Vinita";
// let marks = 78;

// console.log("Student:", studentName);
// console.log("Marks:", marks);

// if (marks >= 35) {
//     console.log("Result: Pass");
// } else {
//     console.log("Result: Fail");
// }

// let marks = 68;
// if(marks>=90){
//     console.log("A+");
// }else if(marks>=75){
//     console.log("A");
// }else if(marks>=60){
//     console.log("B");
// }else{
//     console.log("Fail");
// }

// let temperature = 18;
// if(temperature >=35){
//     console.log("Hot");
// } else if(temperature >= 20) {
//     console.log("Pleasant");
// } else {
//     console.log("Cold");
// }

// let marks = 88;
// if (marks >= 90) {
//     console.log("Grade: A+");
// }else if (marks >= 75) {
//     console.log("Grade: A");
// }else if (marks >= 60) {
//     console.log("Grade: B");
// }else if (marks >= 35) {
//     console.log("Grade: C");
// } else {
//     console.log("Fail");
// }

// let age = 23;
// if (age >= 60) {
//     console.log("Senior Citizen");
// }else if (age >= 18) {
//     console.log("Adult");
// }else if (age >= 13) {
//     console.log("Teenager");
// } else {
//     console.log("Child");
// }

// let tempwerature = 32;
// if (tempwerature >= 40) {
//     console.log("Very Hot");
// }else if (tempwerature >= 30) {
//     console.log("Hot");
// }else if (tempwerature >= 20) {
//     console.log("Pleasant");
// }else{
//     console.log("Cold");
// }

// let StudentName = "Vinita";
// let marks = 92;
// console.log("Student Name:", StudentName);
// console.log("Marks:", marks);
// if (marks >= 90) {
//     console.log("Grade: A+");
// }else if (marks >= 75) {
//     console.log("Grade: A");
// }else if (marks >= 60) {
//     console.log("Grade: B");
// }else if (marks >= 35) {
//     console.log("Grade: C");
// }else {
//     console.log("Fail");
// }

// if (marks >= 35) {
//     console.log("Result: Pass");
// }else{
//     console.log("Result: Fail");
// }

// let username = "admin";
// let password = "1234";
// if (username === "admin" && password === "1234") {
//     console.log("Login successful");
// }else {
//     console.log("Invalid username or password");
// }



// Q6. Check whether all numbers are positive
let arr = [5, 8, 10, 3, -2];
let Guess = false
for(let i = 0; i<arr.length; i++){
    if(arr[i] == -Infinity){
        Guess =true
        break;
    }
}
console.log(Guess)

// Q7. Find the first even number
let arr = [5, 9, 11, 14, 18];
for(let i = 0;  i < arr.length; i++){
    if(arr[i]%2==0){
        FirstEven= arr[i];
        break;
    }
}
console.log(FirstEven);

// Q8. Find the index of the largest number
let arr = [5, 18, 12, 30, 25];
let largest = 5;
let index ;
for(let i = 0; i<arr.length; i++){
    if(arr[i]>largest){
        largest = arr[i];
        index = i
    }
}
console.log(index);

// Q9. Count numbers divisible by 5
let arr = [10, 7, 15, 22, 25, 18];
let count = 0;
for(let i = 0; i<arr.length; i++){
    if(arr[i]%5==0){
        count++;
    }
}
console.log(count)


// Q10.Find both the largest and smallest numbers in one loop.
let arr = [12, 8, 25, 3, 18, 10];
let largest = arr[0];
let smallest = arr[0];
for(let i = 0; i<arr.length; i++){
    if(arr[i]>largest){
        largest= arr[i];
    }
    else if (arr[i]<smallest){
        smallest=arr[i];
    }
}
console.log("Largest : " +largest)
console.log("Smallest : " +smallest);