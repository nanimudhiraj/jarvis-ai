
function startJarvis() {
    const input = document.getElementById("command");
    const output = document.getElementById("response");

    if (!input || !output) {
        alert("JARVIS: HTML elements missing!");
        return;
    }

    const command = input.value.trim().toLowerCase();

    if (!command) {
        output.innerText = "Please type something, sir.";
        return;
    }

    let response = "";

    if (command.includes("hello") || command.includes("hi")) {
        response = "Hello sir! JARVIS is online.";
    } else if (command.includes("your name")) {
        response = "I am JARVIS, your personal assistant.";
    } else if (command.includes("time")) {
        response = "Current time is " + new Date().toLocaleTimeString();
    } else if (command.includes("date")) {
        response = "Today's date is " + new Date().toLocaleDateString();
    } else if (command.includes("how are you")) {
        response = "I am functioning perfectly, sir.";
    } else {
        response = "Sorry sir, I am still learning.";
    }

    output.innerText = response;
    input.value = "";

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(response);
        speech.lang = "en-IN";
        speech.rate = 1;

        window.speechSynthesis.speak(speech);
}
}

function startListening() {

function startListening() {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    const output = document.getElementById("response");

    if (!SpeechRecognition) {
        output.innerText = "Voice recognition is not supported in this browser.";
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;

    output.innerText = "Listening, sir...";

    recognition.onresult = function(event) {
        document.getElementById("command").value =
            event.results[0][0].transcript;

        startJarvis();
    };

    recognition.onerror = function() {
        output.innerText = "Please try speaking again, sir.";
    };

    recognition.start();
}



