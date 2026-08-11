let student = new Map();
student.set("Name", "Vinita");
student.set("Age", "23");
student.set("City", "Pune")
console.log(student)
console.log(student.get("Name"));
console.log(student.get("Age"));

let details = new Map();
student.set("item", "Laptop");
student.set("Salary", "70000");
student.set("Brand", "HP");
console.log(details.has("Brand"));
console.log(details.has("Color"));

// let marks = new Map();
// marks.set("English", "80");
// marks.set("Maths", "90");
// marks.set("Science", "85");
// let total = 0
// console.log("Subject Report");
// console.log("------------------------");
// for(let [key, value] of marks){
//     console.log(key + " : " + value);
//     total = total + value
// }
// console.log("------------------------");
// console.log("Total : " + total );

let marks = new Map();

marks.set("English", 80);
marks.set("Maths", 90);
marks.set("Science", 85);

let total = 0;

console.log("Subject Report");
console.log("------------------------");

for(let [key, value] of marks){

    console.log(key + " : " + value);

    total = total + value;
}

console.log("------------------------");
console.log("Total : " + total);


let students = new Map();
students.set("Name", "Vinita")
students.set("Age", "23")
students.set("Course", "Javascript")
students.set("College", "ADYPU")
students.set("City", "Pune")
console.log("-----------------------------");
console.log("Student ID Card");
console.log("-----------------------------");
for(let [key, value] of students){
    console.log(key + " : " + value)
}
console.log("-----------------------------");


let data = new Map();

data.set("A",10);
data.set("B",20);
data.set("A",30);

console.log(data.get("A"));
console.log(data.size);