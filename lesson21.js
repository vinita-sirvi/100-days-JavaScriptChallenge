let cities = ["Pune", "Mumbai", "Delhi", "Jaipur"];
for (let i =0 ; i < cities.length; i++){
    console.log(cities[i])
}

let marks = [80, 90, 85, 70];
let sum = 0;
for(let i = 0; i< marks.length; i++){
    sum = sum + marks[i];
}
console.log("Total Marks : " + sum)


let numbers = [2, 4, 6, 8, 10];
for(let i =0 ; i<numbers.length; i++){
    console.log(numbers[i]*2)
}

console.log("Student List");
console.log("-----------------");
let students = ["Vinita", "Rahul", "Priya", "Aman"];
for(let i = 0; i<students.length; i++){
    let total = students[i] + 1
    console.log((i + 1) + "." + students[i])
}
console.log("-----------------");
console.log("Total Students : " + students.length)

