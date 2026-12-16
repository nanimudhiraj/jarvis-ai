
function startJarvis() {
    const command = document.getElementById("command").value;
    const response = document.getElementById("response");

    if (command.trim() === "") {
        response.innerText = "Please enter a command, sir.";
        return;
    }

    response.innerText = "Processing...";

    const text = command.toLowerCase();
    let answer;

    if (text.includes("hello")) {
        answer = "Hello sir! JARVIS is online.";
    } else if (text.includes("your name")) {
        answer = "I am JARVIS, your personal AI assistant.";
    } else if (text.includes("how are you")) {
        answer = "I am doing great, sir!";
    } else if (text.includes("time")) {
        answer = "The time is " + new Date().toLocaleTimeString();
    } else if (text.includes("date")) {
        answer = "Today is " + new Date().toLocaleDateString();
    } else {
        answer = "I heard you, sir. I am ready to learn.";
    }

    response.innerText = answer;
}



