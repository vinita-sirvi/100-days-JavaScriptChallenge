let marks=[80,90,85];
let TotalMarks = marks.reduce(
(sum,mark) => sum+mark ,
0
);
console.log(TotalMarks);

let prices=[500,1000,1500,2000];
let TotalPrice = prices.reduce(
(total, price)=> total + price, 0
);
console.log(TotalPrice);

let employees=[

{
name:"Rahul",
salary:50000
},

{
name:"Amit",
salary:30000
},

{
name:"Neha",
salary:60000
}

];
let TotalSalary = employees.reduce(
(total, employe)=> total+employe.salary , 0
);
console.log(TotalSalary);


let cart=[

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
},

{
name:"Monitor",
price:12000
}

];
let Price = cart.reduce(
(total, carts)=> total+carts.price , 0
);
console.log(`Shopping Cart
------------------------
${cart.name} : ${cart.price}
------------------------
Total : ${Price}`)