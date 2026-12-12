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
student.age = "22"
console.log(student.age)

// Task 5: Update JavaScript marks to 90.
student.marks.JavaScript = "90"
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
console.log(students[0].marks.Python)

// 4. Add a new property SQL: 90 inside Priya's marks.
students[0].marks.SQL = "90"
console.log(students[0].marks.SQL)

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