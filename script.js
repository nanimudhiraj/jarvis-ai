
function startJarvis() {
  const input = document.getElementById("command");
  const output = document.getElementById("response");

  if (!input || !output) {
    alert("HTML elements missing!");
    return;
  }

  const command = input.value.trim().toLowerCase();

  if (!command) {
    output.innerText = "Please type a command, sir.";
    return;
  }

  let response;

  if (command.includes("hello") || command.includes("hi")) {
    response = "Hello sir! JARVIS is online.";
  } else if (command.includes("your name")) {
    response = "I am JARVIS, your personal AI assistant.";
  } else if (command.includes("time")) {
    response = "Current time: " + new Date().toLocaleTimeString();
  } else if (command.includes("date")) {
    response = "Today's date: " + new Date().toLocaleDateString();
  } else if (command.includes("how are you")) {
    response = "I am functioning perfectly, sir.";
  } else {
    response = "I am still learning, sir.";
  }

  output.innerText = response;
  input.value = "";

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(response);
    window.speechSynthesis.speak(speech);
  }
}


