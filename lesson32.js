let marks = [80,25,90,30,75];
let result = marks.filter(mark => mark >=35);
console.log(result)

let numbers = [1,2,3,4,5,6,7,8,9,10];
let Even = numbers.filter(even =>even%2 ===0 );
let Odd = numbers.filter(odd => odd%2 !== 0);
console.log(Even);
console.log(Odd);

let products = [
    {
        name: "Laptop",
        price: 70000
    },
    {
        name: "Mouse",
        price: 500
    },
    {
        name: "Keyboard",
        price: 1500
    },
    {
        name: "Monitor",
        price: 12000
    }
];
let items = products.filter(product => product.price > 1000);
console.log(items);


let employees = [
    {
        name: "Rahul",
        salary: 50000
    },
    {
        name: "Amit",
        salary: 25000
    },
    {
        name: "Neha",
        salary: 60000
    },
    {
        name: "Priya",
        salary: 28000
    }
];
let people = employees.filter(employee=> employee.salary>=30000);
let person =people.map(employe => `${employe.name} - ${employe.salary} `);
console.log(person);


