let books = ["Java", "Python"];
books.unshift("JavaScript");
console.log(books)


let animals = ["Dog", "Cat", "Lion"];
animals.shift()
console.log(animals)

let numbers = [20, 30];
numbers.unshift(10);
numbers.push(40);
numbers.shift();
console.log(numbers);


let queue = []
queue.push("A")
queue.push("B")
queue.unshift("VIP")
queue.shift()
console.log("Queue")
console.log("---------")
console.log(queue[0])
console.log(queue[1])