let employee = {
    name: "Rahul",
    company: "Google",
    salary: 50000
};
for(let key in employee){
    console.log(key)
}

for(let key in employee){
    console.log(employee[key])
}

for(let key in employee){
    console.log(key + " : " + employee[key])
}

let product = {
    name: "Laptop",
    brand: "HP",
    price: 70000,
    ram: "16GB"
};
console.log("Product Details");
console.log("--------------------");
for(let key in product){
    console.log(key + ":" + product[key]);
}
console.log("--------------------");