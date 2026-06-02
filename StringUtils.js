// 1. Create the stringUtils.js Module:
// ○ Define and export the following functions:
// ■ capitalize(str): Converts the first letter of a string to
// uppercase.
// ■ reverse(str): Reverses the characters in a string.
// ■ contains(str, substr): Checks if a substring exists within a
// string and returns true or false.
// 3. Ensure Reusability:
// ○ Design the module functions to handle edge cases, such as empty
// strings or undefined inputs.
function capitalize(str) {
  if (typeof str != "string" || str.length === 0) {
    return `Please enter string thats not empty ${str}`;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

//console.log(capitalize(5));

function reverse(str) {
  if (typeof str != "string" || str.length === 0) {
    return `Please enter string thats not empty${str}`;
  }
  return str.split("").reverse().join("");
}
//console.log(reverse("hello"));

function contains(str, substr) {
  if (typeof str != "string" || str.length === 0) {
    return `Please enter string thats not empty`;
  }
  if (typeof substr != "string" || substr.length === 0) {
    return `Please enter string thats not empty`;
  }
  return str.includes(substr);
}
// console.log(contains("Helllo", "el"));
// console.log(contains("Helllo", "Hi"));

// export 
module.exports = {
  capitalize,
  reverse,
  contains,
}