let form = document.getElementById("registrationForm");

let username = document.getElementById("username");

let email = document.getElementById("email");

let password = document.getElementById("password");

let message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();
    let nameValue = username.value.trim();
    let emailValue = email.value.trim();
    let passwordValue = password.value.trim();

    if (nameValue === "") {

        message.textContent = "Name is required";
        message.classList.add("error");
        message.classList.remove("success");
        return;
    }


    if (!emailValue.includes("@") || !emailValue.includes(".")) {
        message.textContent = "Please enter a valid email";
        message.classList.add("error");
        message.classList.remove("success");
        return;
    }

    if (passwordValue.length < 8) {
        message.textContent = "Password must contain at least 8 characters";
        message.classList.add("error");
        message.classList.remove("success");
        return;
    }

    console.log("Name:", nameValue);
    console.log("Email:", emailValue);
    // console.log("Password:", passwordValue);

    message.textContent = "Registration Successful!";
    message.classList.remove("error");
    message.classList.add("success");

});