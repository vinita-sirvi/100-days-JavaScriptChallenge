let username = undefined;
console.log(username ?? "Guest");

let age = null;
console.log(age ?? 18);

let product = {
    name: "Laptop"
};
console.log(product?.name);
console.log(product.brand ?? "HP");

let student = {
    name: "Vinita"
};
console.log(student?.name);
console.log(student.city ?? "Pune");

let employee = {
    name: "Rahul",
    company: {
        name: "Google"
    }
};
console.log("Employee Card");
console.log("---------------------");
console.log("Name : " + employee.name);
console.log("Coompany : " + employee.company?.name);
console.log("Department : " + employee.department?? "Not Assigned");
console.log("Salary : " + employee.salary?? "Not Available");
console.log("---------------------");
