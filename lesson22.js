let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits.includes("Banana"));
console.log(fruits.includes("Orange"));

let students = ["Vinita", "Rahul", "Priya", "Aman"];
console.log(students.indexOf("Rahul"));
console.log(students.indexOf("Aman"));
console.log(students.indexOf("Neha"));

let courses=["Java", "Python", "JavaScript"];
if(courses.includes("Python")){
    console.log("Python course available");
}else{
    console.log("Course not available")
}

let users=["Vinita", "Rahul", "Priya"];
let loginUser = "Rahul";
if(users.includes("Rahul")){
    console.log("Login Successful")
}else{
    console.log("User not found")
}