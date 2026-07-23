function total(...numbers){

    return numbers.reduce(

        (sum,num)=>sum+num,

        0

    );

}

console.log(total(10,20,30,40));

function showNames(...names){
    for(let name of names){
        console.log(name)
    }
}
showNames("Vini", "Divu","lallu");

let fruits=[

"Apple",

"Banana",

"Mango",

"Orange"

];
let [first , ...remaining] = fruits;
console.log(first);
console.log(remaining);


let employee={

name:"Rahul",

salary:50000,

company:"Google",

city:"Pune"

};
let {name, ...remain} = employee;
console.log(name);
console.log(remain);


function studentMarks(name, ...marks){

    let total = marks.reduce(
        (sum, mark) => sum + mark,
        0
    );

    console.log("Student : " + name);

    console.log("Marks");

    for(let mark of marks){
        console.log(mark);
    }

    console.log("Total : " + total);

    console.log("Average : " + total / marks.length);

}

studentMarks(
    "Vinita",
    80,
    90,
    85,
    88
);