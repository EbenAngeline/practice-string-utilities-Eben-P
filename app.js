/*
Tasks
Part 1: Initial Setup
1. Create a new project folder named string-utilities.
2. Inside the folder, create the following files:
○ stringUtils.js: This will be the custom module.
○ app.js: This will be the main file where the module is tested.
Part 2: Practicing String Utilities

2. Test the Module in app.js:
○ Import the stringUtils.js module into app.js.
○ Test each function with different string inputs and log the results to
the console.

*/
// imports
const stringUtils = require("./stringUtils.js");
console.log(stringUtils.capitalize("hello world"));
console.log(stringUtils.reverse("JavaScript"));
console.log(stringUtils.contains("Mississipi", "ip"));
console.log(stringUtils.contains("Helllo", "Hi"));

// testing edge cases
console.log(stringUtils.capitalize(6));
console.log(stringUtils.capitalize("string utilities"));