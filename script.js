
function startJarvis() {
    const input = document.getElementById("command");
    const output = document.getElementById("response");

    if (!input || !output) {
        alert("JARVIS elements not found!");
        return;
    }

    const command = input.value.trim().toLowerCase();

    if (!command) {
        output.innerText = "Please give me a command, sir.";
        return;
    }

    let answer = "";

    if (command.includes("hello") || command.includes("hi")) {
        answer = "Hello sir! JARVIS is online.";
    }
    else if (command.includes("your name")) {
        answer = "I am JARVIS, your personal assistant.";
    }
    else if (command.includes("how are you")) {
        answer = "I am functioning perfectly, sir.";
    }
    else if (command.includes("time")) {
        answer = "The time is " + new Date().toLocaleTimeString();
    }
    else if (command.includes("date")) {
        answer = "Today's date is " + new Date().toLocaleDateString();
    }
    else if (command.includes("who created you")) {
        answer = "You are my creator, sir.";
    }
    else {
        answer = "I am listening, sir. I am still learning.";
    }

    output.innerText = answer;
    input.value = "";

    // VOICE RESPONSE
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(answer);
        speech.lang = "en-IN";
        speech.rate = 1;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }
}

// VOICE RECOGNITION
function startListening() {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    const output = document.getElementById("response");

    if (!SpeechRecognition) {
        output.innerText = "Voice recognition not supported.";
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    output.innerText = "Listening, sir...";

    recognition.onresult = function(event) {
        document.getElementById("command").value =
            event.results[0][0].transcript;

        startJarvis();
    };

    recognition.onerror = function(event) {
        output.innerText = "Voice error: " + event.error;
    };

    recognition.start();
}
