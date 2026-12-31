let fetchBtn = document.getElementById("fetchBtn");
let postContainer = document.getElementById("postContainer");

async function getPost() {

    postContainer.textContent = "Loading...";

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();

        postContainer.innerHTML = `
            <h2>${data.title}</h2>
            <p>${data.body}</p>
            <p>Post ID: ${data.id}</p>
            <p>User ID: ${data.userId}</p>
        `;

    } catch (error) {

        postContainer.textContent = "Error: " + error.message;

    }
}

fetchBtn.addEventListener("click", getPost);