function greet(name) {
  return "Hello, " + name + "!";
}

// In the browser: show a message on the page
if (typeof document !== "undefined") {
  document.getElementById("message").textContent = greet("UCP students");

  // Settings come from config.js. The CD workflow makes that file.
  const env = typeof APP_ENV === "undefined" ? "development" : APP_ENV;
  const version = typeof APP_VERSION === "undefined" ? "my PC" : APP_VERSION;
  document.getElementById("env").textContent = "Environment: " + env + " | Version: " + version;
}

// In Node.js (for unit tests): share the function
if (typeof module !== "undefined") {
  module.exports = { greet };
}