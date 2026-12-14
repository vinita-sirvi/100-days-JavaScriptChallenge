// Q1. What is the difference between an array and an object?
// Array is a function which declares many values in single variable and objects stores data in key value parseInt. 


// Q2. How do you access Python marks from this object?
// let student = {
//     name: "Rahul",
//     marks: {
//         JavaScript: 75,
//         Python: 80
//     }
// };
// console.log(student.marks.Python) 


// Q3. What will this code print?
// let numbers = [10, 20, 30, 40];
// for (let i = 0; i < numbers.length; i++) {
//     console.log(numbers[i]);
// }
// 10
// 20
// 30
// 40


// Q4. What is the purpose of found = false in our student-search program?
// it make sure the matche is found or not . 

// Task 1: Square every number using map().
// Given:
// let arr = [2, 3, 4, 5, 6];
// Expected output:
// [4, 9, 16, 25, 36]
// Hints:
// - Create a new variable called squaredArr.
// - Use .map().
// - Use a callback function.
// - Return num * num.
let arr = [2,3,4,5,6]
let newArr = arr.map(function(num){
    return num * num;
})
console.log(newArr)

// Task 2
// Now let's increase the difficulty slightly.
// Given:
// let prices = [100, 200, 300, 400, 500];
// Task: Increase every product price by 10%.
// Expected output:
// [110, 220, 330, 440, 550]
// Hint:
// 10% of a price = price * 0.10
// New price = original price + 10% of original price.
// Use map() and return the new price.
// Try it yourself. After checking this, we'll learn another important map() concept: working with arrays of objects,
// which connects directly to your Day 10 student-management practice.

let prices = [100, 200, 300, 400, 500]
let result = prices.map(function(percent){
    return percent + percent * 0.10
})
console.log(result)


// Task 3
// Now let's connect map() with Day 10 objects.
// Given:
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Headphones", price: 3000 }
// ];

// Task: Use map() to create a new array containing only the product names.
// Expected output:
// ["Laptop", "Mobile", "Headphones"]

// Hints:
// - Use products.map().
// - Access each product using a callback parameter.
// - Return product.name.
// Try writing the code yourself. We'll understand how map() works with objects before moving to filter().
let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 3000 }
];
let newProduct = products.map(function(names){
    return names.name
})
console.log(newProduct)


// Task 4
// Let's try one more object-based map() exercise.
// Task: Increase every product's price by 10% and return a new array of product objects.
// Given:
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Headphones", price: 3000 }
// ];

// Expected output:
// [
//     { name: "Laptop", price: 55000 },
//     { name: "Mobile", price: 22000 },
//     { name: "Headphones", price: 3300 }
// ]

// Hints:
// 1. Use products.map().
// 2. Receive one product object in the callback.
// 3. Return a new object containing name and updated price.
// Important: We want a new array of objects, not just an array of prices.

// Try it yourself. We'll check your logic carefully before moving to filter().

let productPrice = products.map(function(price){
    new_price = price.price + price.price * 0.10
    return {
    name: price.name,
    price: new_price
    };
})
console.log(productPrice)


// Answer these three questions in your own words:
// 1. What does map() return?
// map() returns the new array which contains the results . 

// 2. Why did we use return {} instead of return new_price?
// beacause we want t he whole new array to print . that means we have to print object . 

// 3. Does map() modify the original products array in our example?
// no it does not modify original array it create new array . 


// Concept 2: filter() 

// Task 1
// Given:
// let numbers = [12, 45, 8, 60, 23, 90, 15];
// Task: Use filter() to get only numbers greater than 30.
// Expected output:
// [45, 60, 90]
// Hints:
// - Create a variable called filteredNumbers.
// - Use .filter().
// - Return the condition num > 30.
// Try writing the code yourself. We'll check it line by line before moving to the next exercise.
let numbers = [12, 45, 8, 60, 23, 90, 15]
let results = numbers.filter(function(num){
    return num > 30
})
console.log(results)

// Task 2
// Let's connect filter() with objects, just like we did with map().

// Given:
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Headphones", price: 3000 },
//     { name: "Tablet", price: 35000 },
//     { name: "Mouse", price: 800 }
// ];
// Task: Select products whose price is greater than ₹10,000.
// Expected output:
// [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 35000 }
// ]
// Hints:
// 1. Use products.filter().
// 2. Access the price using product.price.
// 3. Return the condition product.price > 10000.
// Your turn: Write the code yourself. We'll check your understanding of filtering objects before moving to reduce().
let products1 = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 3000 },
    { name: "Tablet", price: 35000 },
    { name: "Mouse", price: 800 }
];
let result1 = products1.filter(function(prices){
    return prices.price > 10000
})
console.log(result1)

// One important filter concept
// Does filter() modify the original products1 array, or does it create a new array and leave products1 unchanged?
// it does not modify original array it just filter the array based on certain condition . 


// Next concept: reduce()
// Practice 1
// Calculate the total using reduce():
// let prices = [100, 200, 300, 400];
// Expected output:
// 1000
// Write the complete code yourself. Don't use a for loop.
let price = [100, 200, 300, 400];
let result2 = price.reduce(function(sum, current_val){
    return sum + current_val
}, 0)
console.log(result2)


// Practice 2 — Reduce with multiplication
// Given:
// let numbers = [2, 3, 4];
// Use reduce() to multiply all numbers.
// Expected output: 24
// Hint: Instead of adding, multiply the accumulator by the current value.
let numbers1 = [2, 3, 4];
let multiply = numbers1.reduce(function(multiple, current){
    return multiple*current
}, 1)
console.log(multiply)



// Reduce with array of objects
// Now let's apply reduce() to something practical.
// Given:
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Headphones", price: 3000 },
//     { name: "Tablet", price: 35000 },
//     { name: "Mouse", price: 800 }
// ];
// Your task: Calculate the total price of all products using reduce().
// Expected output:
// 108800
// Hints:
// - Accumulator stores the running total.
// - Current value represents one complete product object.
// - Access its price using currentProduct.price.
// - Initial value should be 0.
// Write the code yourself. Take your time!
let products2 = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 3000 },
    { name: "Tablet", price: 35000 },
    { name: "Mouse", price: 800 }
];
let total_p = products2.reduce(function(sum, current_p){
    return sum + current_p.price
}, 0)
console.log(total_p)


// Before the final workbook exercise, answer these three questions:
// 1. What is the main difference between map() and filter()?
// map() basically transform the value and filter() return value based on certain condition . 

// 2. What is the role of the accumulator in reduce()?
// accumulator basically stores the running total . 

// 3. Why do we write current_p.price instead of just current_p in your solution?
// current_p.price gives the actual price from the object . 



// Final workbook exercise
// Final exercise
// Task: Filter products and calculate total price.
// We will combine all three methods: filter(), map() and reduce().
// Given:
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Headphones", price: 3000 },
//     { name: "Tablet", price: 35000 },
//     { name: "Mouse", price: 800 }
// ];

// Your requirements
// Step 1 — Filter
// Use filter() to select products whose price is greater than 10,000.
// Step 2 — Map
// Use map() to extract only the product names from the filtered products.
// Expected:
// ["Laptop", "Mobile", "Tablet"]
// Step 3 — Reduce
// Use reduce() to calculate the total price of the filtered products.
// Expected:
// 105000
// Important
// Perform these steps separately and store the result of each method in a variable.
// Don't combine everything into one line yet. I want you to understand how data moves from one method to another.
// Start with Step 1: Write your filter() code. We'll review it before moving to Step 2.
let products3 = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 3000 },
    { name: "Tablet", price: 35000 },
    { name: "Mouse", price: 800 }
];
let greater = products3.filter(function(num){
    return num.price>10000
})
console.log(greater)
let filtered = greater.map(function(names){
    return names.name
})
console.log(filtered)
let total_price = greater.reduce(function(sum, current_val){
    return sum + current_val.price
}, 0)
console.log(total_price)

// Final assessment
// Before marking Day 11 complete, answer these two questions:
// 1. Why did you use greater as the input for both map() and reduce() instead of using the original products3 array?
// because we need  filtered names and total of filtered prices 

// 2. If you change the filter condition to num.price >= 1000, what will be the total price calculated by reduce()?
// that is 10800