let marks=[80,90,85];
let grade = marks.map(mark => 5 + mark);
console.log(grade)

let prices=[100,200,300];
let amount = prices.map(price => price *(1+10/100));
console.log(amount);

let cities=[
"Pune",
"Mumbai",
"Jaipur"
];
let upperCase = cities.map(city => city.toUpperCase())
console.log(upperCase)

let employees=[
    {
        name:"Rahul",
        company:"Google"
    },
    {
        name:"Amit",
        company:"Microsoft"
    },
    {
        name:"Neha",
        company:"Amazon"
    }
];
let deatil = employees.map(employe => `${employe.name} - ${employe.company}`);
console.log(deatil)