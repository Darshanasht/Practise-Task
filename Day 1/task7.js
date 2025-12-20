// Write a function sayHello with a parameter name that defaults to "Guest" if not provided. Log the output when called with and without an argument.
function sayHello(name = "Guest") {
  console.log(`Hello, ${name}!`);
}

// Call without argument
sayHello();

// Call with argument
sayHello("Ram");