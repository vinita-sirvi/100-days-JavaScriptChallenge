let day = 6;
switch(day){
    case 1:
        console.log("1 - Monday");  
        break;
    case 2:
        console.log("2 - Tuesday");
        break;
    case 3:
        console.log("3 - Wednesday");
        break;
    case 4:
        console.log("4 - Thursday");
        break;
    case 5:
        console.log("5 - Friday");
        break;
    case 6:
        console.log("6 - Saturday");
        break;
    case 7:
        console.log("7 - Sunday");
        break;
    default:
        console.log("Invalid day");
}

let operator = "+";
let num1 = 20;
let num2 = 10;
switch(operator){
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        console.log(num1 / num2);
        break;
    default:
        console.log("Invalid operator");
}

let choice = 2;
switch(choice){
    case 1:
        console.log("Check Balance");
        break;
    case 2:
        console.log("Withdrawal Money");
        break;
    case 3:
        console.log("Deposit Money");
        break;
    case 4:
        console.log("Exit");
        break;
    default:
        console.log("Invalid choice");
}
