
function startJarvis() {
  const input = document.getElementById("command");
  const command = input.value.trim().toLowerCase();

  if (!command) {
    speak("Please give me a command, sir.");
    return;
  }

  let response = "";

  if (command.includes("hello") || command.includes("hi")) {
    response = "Hello sir! JARVIS is online.";
  } 
  else if (command.includes("your name")) {
    response = "I am JARVIS, your personal AI assistant.";
  }
  else if (command.includes("time")) {
    response = "The current time is " +
      new Date().toLocaleTimeString();
  }
  else if (command.includes("date")) {
    response = "Today's date is " +
      new Date().toLocaleDateString();
  }
  else if (command.includes("how are you")) {
    response = "I am functioning perfectly, sir.";
  }
  else if (command.includes("thank")) {
    response = "Always happy to help, sir.";
  }
  else {
    response = "I am still learning this command, document.getElementById("response").innerText = response;
  document.getElementById("command").value = "";
  speak(response);
}

function speak(message) {
  const speech = new SpeechSynthesisUtterance(message);
  speech.lang = "en-US";
  speech.rate = 1;
  window.speechSynthesis.speak(speech);
}
