let numbers = [10,20,30,40,50];
let GreaterNum = numbers.find(number => number>25);
console.log(GreaterNum);

let students = [
    {
        id:1,
        name:"Vinita"
    },
    {
        id:2,
        name:"Rahul"
    },
    {
        id:3,
        name:"Priya"
    }
];
let Name = students.find(student=>student.name ==="Rahul");
console.log(Name);


let products = [
    {
        name:"Laptop",
        price:70000
    },
    {
        name:"Mouse",
        price:500
    },
    {
        name:"Keyboard",
        price:1500
    }
];
let find = products.find(product => product.price >1000);
console.log(find)


let employees = [
    {
        id:101,
        name:"Rahul",
        department:"HR"
    },
    {
        id:102,
        name:"Amit",
        department:"IT"
    },
    {
        id:103,
        name:"Neha",
        department:"Finance"
    }
];
let getEmployee = employees.find(employee=> employee.id === 102);
console.log(`Employee details
-----------------------
ID : ${getEmployee.id}
Name : ${getEmployee.name}
Department : ${getEmployee.department}`)