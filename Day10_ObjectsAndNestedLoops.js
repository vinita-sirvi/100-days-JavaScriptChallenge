// Guided hands-on coding
// Let's build a small student record together.

// Start with this object:
let student = {
    name: "Rahul",
    age: 21,
    course: "Information Technology",

    contact: {
        email: "rahul@gmail.com",
        phone: "9876543210"
    },

    marks: {
        JavaScript: 75,
        Python: 80,
        SQL: 85
    }
};


// Try these one by one:

// Task 1: Print the student's name.
console.log(student.name)
// Expected output: Rahul


// Task 2: Print the student's email.
console.log(student.contact.email)
// Expected output: rahul@gmail.com

// Task 3: Print the student's Python marks.
console.log(student.marks.Python)
// Expected output: 80

// Task 4: Update the student's age to 22.
student.age = 22
console.log(student.age)

// Task 5: Update JavaScript marks to 90.
student.marks.JavaScript = 90
console.log(student.marks.JavaScript)

// Task 6: Add a new property city: "Pune" inside the contact object.
student.contact.city = "Pune"
console.log(student.contact.city)

// Task 7: Print the complete updated student object.
console.log(student)



// 7. Workbook task — Student Management Data Operations
// Day 10 exercise
// Your workbook asks you to create student-management data operations.

// We'll build this gradually.

// Create an array of three student objects:
let students = [
    {
        id: 1,
        name: "Amit",
        marks: {
            JavaScript: 80,
            Python: 85
        }
    },
    {
        id: 2,
        name: "Priya",
        marks: {
            JavaScript: 90,
            Python: 88
        }
    },
    {
        id: 3,
        name: "Rahul",
        marks: {
            JavaScript: 75,
            Python: 82
        }
    }
];

// For now, your tasks are:
// 1. Print Priya's name.
console.log(students[1].name)

// 2. Print Rahul's JavaScript marks.
console.log(students[2].marks.JavaScript)

// 3. Update Amit's Python marks to 95.
students[0].marks.Python = 95;
console.log(students[0].marks.Python);

// 4. Add a new property SQL: 90 inside Priya's marks.
students[1].marks.SQL = 90
console.log(students[1].marks.SQL)

// 5. Print the updated student records.
console.log(students)
// We'll use loops to work with all students after you understand accessing individual objects.



// 9. Interview check
// Answer these in your own words:
// 1. What is an object in JavaScript?
// obejct is key value pair data type. 

// 2. What is the difference between an array and an object?
// Array is a function which declares many values in single variable and objects stores data in key value parseInt. 

// 3. What is a key-value pair?
// key value pair is basically key which has a value which can be updated at any time . 

// 4. What is the difference between dot notation and bracket notation?
// dot notation uses property name directly and bracket notation uses string or variable . 

// 5. What is a nested object?
// nested object is a object inside the object. 

// 6. How do you update a property inside a nested object?
// like this student.marks.JavaScript = "90"
//           console.log(student.marks.JavaScript)


// Q1. What is the difference between these two statements?
// student.age = 22;
// console.log(student.age);
// 1st statement basically update the age and second statement prints that updated age. 


// Q2. In this expression, how many levels do we access?
// students[1].marks.Python
// we access till 2nd  level that is student data in which we access marks of python subject. 



// Next challenge — Access objects using a loop
// Now we'll combine two concepts you've learned:
// - Arrays
// - Objects and nested objects
// Your task: Print the name of every student and their JavaScript marks.
// Expected output:
// Amit - 80
// Priya - 90
// Rahul - 75
// Hints:
// - Use a for loop.
// - Start from index 0.
// - Use students[i] to access the current student.
// - Use .name and .marks.JavaScript to access properties.



let students1 = [
    {
        name: "Amit",
        marks: {
            JavaScript: 80,
            Python: 85
        }
    },
    {
        name: "Priya",
        marks: {
            JavaScript: 90,
            Python: 88
        }
    },
    {
        name: "Rahul",
        marks: {
            JavaScript: 75,
            Python: 82
        }
    }
];
for(let i = 0; i<students1.length; i++){
    // console.log(students1[i].name + "-" + students1[i].marks.JavaScript)
    console.log(students1[i].name + "-" + "Total Marks :" + (students1[i].marks.JavaScript + students1[i].marks.Python))
}


// Next challenge — Find the highest scorer
// Using a for loop, find the student who has the highest total marks (JavaScript + Python).
// Expected output:
// Highest Scorer: Priya
// Total Marks: 178

// Hint: You will need:
// - A variable to store the highest total.
// - A variable to store the highest student's name.
// - An if condition inside your loop.
let Highest_Score = - Infinity
let Highest_Student = ""
for(let i = 0 ; i < students1.length; i++){
    let Total_Marks = (students1[i].marks.JavaScript + students1[i].marks.Python)
    if(Total_Marks > Highest_Score){
        Highest_Score = Total_Marks
        Highest_Student = students1[i].name
    }
}
console.log("Highest Scorer :" , Highest_Student)
console.log("Total Marks :", Highest_Score)



// Task: Find a student by name.
// Given:
// let searchName = "Rahul";
// Use a for loop and an if condition to find Rahul and print:
// Student Found!
// Name: Rahul
// JavaScript Marks: 75
// Python Marks: 82
// Hint: Compare students1[i].name with searchName.
let searchName = "Sneha";
let found = false;
for(let i = 0; i < students1.length; i++){
    if(students1[i].name === searchName){
        found = true
        console.log("Student Found!")
        console.log("Name :", students1[i].name);
        console.log("JavaScript Marks: ", students1[i].marks.JavaScript);
        console.log("Python Marks :", students1[i].marks.Python)
    }
}
if(found === false){
    console.log("Student Not Found ")
}



// Handle the student not found
// What happens if you search for "Sneha" but Sneha isn't present in the array?
// Modify your code so that it prints:
// Student Not Found!
// Hint: Use a boolean variable called found. Initialize it before the loop and update it when a matching student is found.


// Final understanding check
// Answer these three questions in your own words:
// 1. Why do we initialize found = false before the loop?
// to check whethere the matched found or not . 

// 2. Why do we check if (found === false) after the loop?
// to print when whole array is iterate and matched not found . 

// 3. What would happen if we put found = true outside the if condition?
// then it does not print anything . 