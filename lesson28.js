let car = {
    brand: "BMW",
    color: "Black"
};
let jsonData = JSON.stringify(car);
console.log(jsonData);
console.log(typeof(jsonData));

let jsonData = '{"course":"JavaScript","duration":"3 Months"}';
let JsonData = JSON.parse(jsonData);
console.log(JsonData);
console.log(typeof(JsonData));


let employee = {
    name: "Rahul",
    company: "Google",
    salary: 50000
};
let jsonData = JSON.stringify(employee);
console.log(jsonData);
console.log(typeof(jsonData));


let student = {
    name: "Vinita",
    age: 23,
    city: "Pune"
};
let jsonData = JSON.stringify(student);
console.log(jsonData);
console.log(typeof(jsonData));
let obj = JSON.parse(jsonData);
console.log(obj);
console.log(typeof(obj))

