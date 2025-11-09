// badCode.js
// Intentionally bad Node.js code to test SonarLint 😈

// ================== Imports ==================
const fs = require('fs');
const crypto = require('crypto');
const http = require('http');

// Unused imports and variables (Code Smell)
const path = require('path');
let notUsed = 42;

// ================== Global Variables ==================
var count = 0; // using var (bad practice)
let globalSecret = "12345"; // hardcoded secret (Security Vulnerability)
let connection;

// ================== Bad Function Example ==================
function connectToDatabase() {
  // Unused variable
  let dbUrl = "mongodb://localhost:27017/admin";

  // Non-async blocking call (Maintainability)
  const data = fs.readFileSync('nonexistent.txt', 'utf8');
  console.log(data);

  // Duplicate code (repeated logging)
  console.log("Connected to database");
  console.log("Connected to database"); // duplicate line

  // Missing error handling (Bug)
}

// ================== Security Risk Example ==================
function login(username, password) {
  // SQL Injection risk
  let query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  console.log("Running query:", query);

  // Hardcoded password comparison (Vulnerability)
  if (password == "admin123") { // use === instead of ==
    console.log("Logged in as admin");
  } else {
    console.log("Invalid credentials");
  }
}

// ================== Unused, Long, and Complex Function ==================
function doEverything(a, b, c) {
  // Unused parameters (Code Smell)
  let result = 0;

  // Overly complex logic (Maintainability issue)
  for (let i = 0; i < 10; i++) {
    if (a > 5 && b < 3 || c == "test") {
      if (a + b == 8) {
        if (c === "abc") {
          result += a * b;
        } else {
          result -= a / (b + 1);
        }
      } else if (a == b) {
        result += Math.random();
      } else {
        result++;
      }
    }
  }

  // Dead code
  return result;
  console.log("This will never run"); // unreachable code
}

// ================== Dangerous Function ==================
function hashPassword(password) {
  // Insecure hashing algorithm (Vulnerability)
  return crypto.createHash('md5').update(password).digest('hex');
}

// ================== Bad HTTP Server ==================
http.createServer(function (req, res) {
  // Missing status code and security headers
  res.write("Hello " + req.url); // Potential XSS
  res.end();

  // Variable shadowing
  var count = 5; // shadows global
  count++;

  // Unhandled exception
  JSON.parse("{badJson}");
}).listen(8080);

console.log("Server started on port 8080");

// ================== Misc Bugs ==================
// Unused promise and missing catch
new Promise((resolve, reject) => {
  resolve("Done");
}).then((msg) => {
  console.log(msg);
});

// Missing semicolon
function test() {
  console.log("Missing semicolon")
}

// Wrong logical operator (Bug)
let value = false;
if (value = true) {
  console.log("This will always run!");
}

// Empty catch block (Code Smell)
try {
  throw new Error("Error");
} catch (e) {}

// ================== Infinite recursion ==================
function recurse(n) {
  if (n == 0) return 0;
  else return recurse(n - 1) + recurse(n - 2); // exponential recursion
}

recurse(5);


if (value = true) {
  console.log("This will always run!");
}
