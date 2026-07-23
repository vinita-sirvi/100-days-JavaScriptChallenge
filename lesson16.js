function add(a,b){
    return a + b;
}

console.log(add(10, 20))


function cube(number){
    return number ** 3;
}

console.log(cube(3));


function fullName(firstName, lastName){
    return firstName + " " + lastName;
}
console.log(fullName("Vinita", "Sirvi"))


function totalMarks(english , maths, science){
    return english + maths + science;
}

let total = totalMarks(80, 90, 85)
let avg = total/3;
console.log("Total : " , total);
console.log("Average :" , avg)


function isEven(number){
    if(number%2==0){
        return true;
    }
    else{
        return false;
    }
}
console.log(isEven(8))