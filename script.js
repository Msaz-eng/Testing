// 1. Store variables
let userName = "didy";
let score = 10 + 5;

// 2. Create a reusable function
function makeMessage(name, points) {
    return `Hello, ${name}! Your score`;
}

// 3. Update multiple HTML elements
document.getElementById("greeting").textContent = makeMessage(userName, score);
document.getElementById("status").textContent = "Everything loaded properly!";
