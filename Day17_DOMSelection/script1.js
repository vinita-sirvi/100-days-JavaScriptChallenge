let taskInput = document.getElementById("taskInput");
let addButton = document.getElementById("addButton");
let taskList = document.getElementById("taskList");

addButton.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if (task === "") {
    alert("Please enter a task!");
    return;
    }

    let list = document.createElement("li");

    list.textContent = task;

    let deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");   

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        list.remove();
    });

    list.appendChild(deleteButton);

    taskList.appendChild(list);

    taskInput.value = "";

});

// deleteButton.addEventListener("click", function() {
//     deleteButton.parentElement.remove()

// });

// Your next task
// Inside your existing click event listener, write code to:
// 1. Get the text entered in the input field.
// 2. Create a new li element.
// 3. Put the entered text inside the li.
// 4. Add the new li to taskList.
// Hint: You already know all the DOM methods required!