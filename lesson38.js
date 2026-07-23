function welcome(name = "Guest"){
    console.log("Welcome " +name);
}
welcome();
welcome("Vinita")


function calculator(a,b=10){
    console.log("Addition : " +(a+b));
    console.log("Subtraction : " + (a-b));
    console.log("Multiplication : " + (a*b));
    console.log("Division : " + (a/b))

}
calculator(20);

function student(

name="Unknown",

course="JavaScript"

){
    console.log(name , course)
}
student();

student("Vinita");

student("Rahul","React");


const employee=(

name="Unknown",

salary=30000

)=>{
    console.log(name, salary);
}
employee();




function order(customer = "Guest", ...items){

    console.log("Customer : " + customer);

    console.log("Items");

    if(items.length===0){

        console.log("None");

    }else{

        for(let item of items){

            console.log(item);

        }

    }

    console.log("Total Items : " + items.length);

}

order(
    "Vinita",
    "Laptop",
    "Mouse",
    "Keyboard"
);

order();