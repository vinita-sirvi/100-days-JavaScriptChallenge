let employees = [
    {
        name: "Rahul",
        company: "Google"
    },
    {
        name: "Amit",
        company: "Microsoft"
    }
];
console.log(employees[0].name);
console.log(employees[1].company)

for(let employe of employees){
    console.log(employe.name)
}

let products = [
    {
        name: "Laptop",
        price: 70000
    },
    {
        name: "Mobile",
        price: 25000
    }
];
for(let product of products){
    console.log(product.name + " - " + product.price)
}

let students = [
    {
        name: "Vinita",
        marks: 90
    },
    {
        name: "Rahul",
        marks: 80
    },
    {
        name: "Priya",
        marks: 95
    }
];
console.log("Student Report");
console.log("------------------");
for(let Student of students){
    console.log(Student.name + " - " + Student.marks);
}
console.log("------------------");