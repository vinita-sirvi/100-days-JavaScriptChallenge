const introduction = (name, age) =>{
    return `My name is ${name}
I am ${age} years old`;
}
console.log(introduction("Vinita", 23))


const calculator = (a,b) => {
    return `Addition : ${a+b}
Subtraction : ${a-b}
Multiplication : ${a*b}
Division : ${a/b}`
}
console.log(calculator(10, 20))

const isEven = (num ) =>{
    if(num%2==0){
        return true
    }else{
        return false
    }
}
console.log(isEven(8));
console.log(isEven(5));


let student = {
    name: "Vinita",
    age: 23,
    course: "JavaScript",
    city: "Pune"
};
const studentCard = (student) =>{
    return `-----------------------
Student Card
-----------------------
Name : ${student.name}
Age : ${student.age}
Course : ${student.course}
City : ${student.city}
-----------------------`
}
console.log(studentCard(student))