function greet(name) {
  return "Hello, " + name + "!";
}

// In the browser: show a message on the page
if (typeof document !== "undefined") {
  document.getElementById("message").textContent = greet("UCP students");
}

// In Node.js (for unit tests): share the function
if (typeof module !== "undefined") {
  module.exports = { greet };
}
