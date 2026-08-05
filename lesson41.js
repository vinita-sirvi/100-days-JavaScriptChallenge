let fruits = new Set();
fruits.add("Apple");
fruits.add("Banana");
fruits.add("Mango");
fruits.add("Apple");
console.log(fruits);

let numbers = new Set([
1,
2,
3,
4,
5
]);
numbers.delete(3);
console.log(numbers);
console.log(numbers.size);


let courses = new Set([
"JavaScript",
"React",
"Node.js"
]);
console.log(courses.has("React"));
console.log(courses.has("Python"));


let marks = [
10,
20,
20,
30,
40,
40,
50
];
let mark = new Set(marks);
console.log(mark);
let marks2 = [...new Set(mark)];
console.log(marks2);



let students = [
    "Vinita",
    "Rahul",
    "Vinita",
    "Priya",
    "Rahul",
    "Neha"
];
console.log("Student List");
console.log("------------------------------");
let unique = [...new Set(students)]
for(let i = 0 ; i<unique.length; i++){
    console.log(unique[i]);
}
console.log("------------------------------");
console.log("Total Unique Students : " + unique.length)