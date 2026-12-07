// 1. Store variables
let userName = "Alex";
let score = 10 + 5;

// 2. Create a reusable function
function makeMessage(name, points) {
    return `Hello, ${name}! Your score is ${points+1}.`;
}

// 3. Update multiple HTML elements
document.getElementById("greeting").textContent = makeMessage(userName, score);
document.getElementById("status").textContent = "Everything loaded properly!";
