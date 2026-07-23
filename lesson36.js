let colors = [
    "Red",
    "Blue",
    "Green"
];
let updated = [...colors]
console.log(updated)

let colors = [
    "Red",
    "Blue",
    "Green"
];
let updated = [
    ...colors,
    "orange"
]
console.log(updated)

let frontend = [
"HTML",
"CSS"
];

let backend = [
"Node.js",
"MongoDB"
];
let update = [
    ...frontend,
    ...backend
]
console.log(update)

let employee = {

name:"Rahul",

salary:50000

};
let UpdatedArray = {
    ...employee
}
console.log(UpdatedArray)

let employee = {

name:"Rahul",

salary:50000

};
let UpdatedArray = {
    ...employee,
    salary : 60000
}
console.log(UpdatedArray)

let student = {

name:"Vinita",

age:23,

course:"JavaScript"

};
let NewArray = {
    ...student,
    age : 24,
    city : "Pune"
}
console.log(NewArray)