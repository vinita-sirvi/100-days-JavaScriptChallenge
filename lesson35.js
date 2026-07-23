let student = {
    name: "Vinita",
    age: 23,
    course: "JavaScript",
    city: "Pune"
};
let {name, age, course, city} =student;
console.log(name);
console.log(age);
console.log(course);
console.log(city);


let employee = {
    name: "Rahul",
    salary: 50000
};
let { name : employeeName ,salary : employeeSalary } = employee;
console.log(employeeName);
console.log(employeeSalary);

let product = {
    name: "Laptop",
    price: 70000
};
let{name, price, brand ="HP"} = product;
console.log(name);
console.log(price);
console.log(brand);

let fruits = [
    "Apple",
    "Banana",
    "Mango",
    "Orange"
];
let[first, second, third, fourth] = fruits;
console.log(first);
console.log(second);
console.log(third);
console.log(fourth);


let user = {
    id: 101,
    name: "Vinita",
    email: "vinita@gmail.com",
    city: "Pune"
};
let{id, name, email, city} = user;
console.log("--------------------------");
console.log("User Profile");
console.log("--------------------------");
console.log("ID : "+ id);
console.log("Name :" + name);
console.log("Email :" + email);
console.log("City : " + city);
console.log("--------------------------");