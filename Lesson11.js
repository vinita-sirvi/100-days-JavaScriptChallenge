let age = 22;
let hasLicense = true;
if (age>=18){
    if (hasLicense){
        console.log("You can drive");
    }else{
        console.log("license required");
    }   

}else{
    console.log("You are underage");
}

let username = "Vinita";
let password = "JavaScript123";
if(username =="Vinita"){
    if(password =="JavaScript123"){
        console.log("Login successful");
    }else{
        console.log("Invalid password");
    }
}else{
    console.log("Invalid username");
}

let percentage = 82;
let documentsVerified = true;
if(percentage >= 60){
    if(documentsVerified){
        console.log("Admission Confirmed");
    }else{
        console.log("Verify Documents");
    }
}else{
    console.log("Admission Rejected");
}