let student = {
    name: "Vinita",
    city: "Pune"
};
console.log(student.name);
console.log(student.city);
console.log(student.phone?.length)

let employee = {
    name: "Rahul",
    company: {
        name: "Google"
    }
};
console.log(employee.company.name);
console.log(employee.company?.address);

let fruits = [
    "Apple",
    "Banana"
];
console.log(fruits[5]?.length)


let user = {};
console.log(user.profile?.email);


let student = {
    name: "Vinita",
    address: {
        city: "Pune"
    }
};
console.log("Name : " + student.name);
console.log("City : " + student.address?.city);
console.log("State : " + student.address?.state);
console.log("Phone : " +student.address?.phone)