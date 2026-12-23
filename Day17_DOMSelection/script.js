const { createElement } = require("react");

let heading = document.getElementById("heading");

console.log(heading);



// Your first practice question
// Let's check your understanding before moving to changing HTML content.

// Consider this HTML:
// <h1 id="mainTitle">Welcome to JavaScript</h1>

// <p class="description">Learning DOM manipulation</p>


// Answer these questions:

// Q1. Which method would you use to select the heading using its ID?
// getElementById 

// Q2. Which method would you use to select the paragraph using its class?
// querySelectorAll 

// Q3. Write the JavaScript code to select both elements and store them in separate variables.
// let heading = document.getElementById("heading");
// let paragraphs = document.querySelectorAll("p"); 

// Q4. What is the difference between getElementById() and querySelector()?
// getElementById() searches for an element using its ID.
// querySelector() selects the first element matching a CSS selector.




// 3. Your next practice question
// Consider:
// <h2 class="title">JavaScript</h2>
// <h2 class="title">Python</h2>
// <h2 class="title">React</h2>

// What will happen with this JavaScript?
// let headings = document.querySelectorAll(".title");
// console.log(headings.length);
// console.log(headings[0].textContent);
// console.log(headings[1].textContent);
// console.log(headings[2].textContent);

// Tell me all four outputs and explain what length and textContent represent.
// it basically gives all the titles that is JavaScript, Python , React 
// 3
// JavaScript
// Python
// React




// Your first coding exercise
// Create this HTML:
// <h1 id="mainHeading">My First Website</h1>

// <p id="message">I am learning HTML.</p>
// Now write JavaS                                      
// 1. Select the heading using getElementById().
// let heading = document.getElementById("mainHeading");

// 2. Change its text to "Learning JavaScript DOM".
// heading.textContent = "Learning JavaScript DOM" 

// 3. Select the paragraph using getElementById().
// let paragraph = document.getElementById("message") 

// 4. Change its text to "I can manipulate HTML using JavaScript!".
// paragraph.textContent = "I can manipulate HTML using JavaScript!"  
// Your task: Write the JavaScript code yourself.
// Don't worry about speed. Focus on understanding how we select an element first and then change its c 



// our understanding check
// Consider this code:
// let message = document.getElementById("message");
// message.innerHTML = "Welcome <b>Vinita</b>";

// Answer these three questions:
// 1. What will appear on the webpage?
// Welcome Vinita 

// 2. Will the word Vinita appear bold or normal?
// Vinita appear bold 

// 3. What is the main difference between innerHTML and textContent?
// textContent changes text and innerHTML changes HTML markup 
// Explain in your own words. We'll review your answers before moving to changing CSS styles using JavaScript.



// Your coding practice
// Given this HTML:
// <h1 id="title">My JavaScript Journey</h1>
// <p id="description">I am learning DOM manipulation.</p>


// Write JavaScript to:
// 1. Select the heading and paragraph.
// let heading = document.getElementById("title")
// let paragraph = document.getElementById("description")

// 2. Change heading text color to green.
// heading.style.color = "green";

// 3. Change heading font size to 35px.
// heading.style.fontSize = "35px"; 

// 4. Change paragraph background color to light blue.
// paragraph.style.backgroundColor = "lightblue" 

// 5. Change paragraph text color to dark blue.
// paragraph.style.color = "darkblue"; 


// Quick understanding check
// Why do we write:
// heading.style.fontSize = "35px";

// instead of:
// heading.style.font-size = "35px";

// Think about the difference between CSS naming and JavaScript property naming. Explain in your own words.
// CSS naming and JavaScript property naming are two diffrent things that is why we wrote fontSize instead of font-size 





// understand Step 1
// What is the difference between these two statements?
// let paragraph = document.createElement("p");
// it creates the Element so the paragraph exist in javascript but not visible on the webpage . 

// document.body.appendChild(paragraph);
// it addes paragraph to the webpage 

// Explain what each statement does and why we need both. Take your time!



// Create an element
// Suppose your HTML is:
// <body>
//     <h1>My Learning Page</h1>
// </body>
// Your task: Write JavaScript code to:
// 1. Create a new h2 element.
// let heading = document.createElement("h2")

// 2. Add the text "Welcome to DOM Manipulation!" to it.
// heading.textContent = "Welcome to DOM Manipulation!"

// 3. Add the h2 element to the webpage using appendChild().
// document.body.appendChild(heading) 
// Write the code yourself. I'll check it step by step before we move to removing elements.


// Your turn — understand the logic
// Consider:
// let title = document.getElementById("title");
// title.remove();

// Question: Does title.remove() remove the entire HTML document, or only the selected heading?
// Explain why.
// no its only remove the selected heading because it only removes on the basis on selected id 





// HTML:
// <body>
//     <h1 id="heading">My Website</h1>
//     <p id="para1">First paragraph</p>
//     <p id="para2">Second paragraph</p>
// </body>


// JavaScript:
// let paragraph = document.getElementById("para1");
// paragraph.remove();

// Question: After executing this code:
// - Will the heading remain?
// yes the heading will remain same 

// - Will the first paragraph remain?
// no the first paragraph is removed 

// - Will the second paragraph remain?
// yess it will remain same 



// 1. What is DOM, and why do we use it? 
// DOM stands for Document object Model we use it for data manupulation and connect the html with Javascript functionality 

// 2. What is the difference between textContent and innerHTML?
// textContent changes text and innerHTML changes HTML markup 

// 3. What is the difference between createElement() and appendChild()?
// createElement() creates the new Element and appendChild() appends the new element 

// 4. What does addEventListener() do?
// addEventListener() gives us the functionality to that particular button 

// 5. Why did we use parentElement.remove() for deleting a task instead of taskList.remove()?
// because we want to delete that particular parentElement not the whole taskList 


































