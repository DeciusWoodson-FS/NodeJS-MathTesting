//**Addition
// Adds two numbers and returns the sum
const add = (a, b) => a + b;

//**Subtraction
// Subtracts the second number from the first and returns the difference 
const subtract = (a, b) => a - b;

//**Multiplication
// Multiplies two numbers and returns the product */
const multiply = (a, b) => a * b;

//**Divsion
// Divides the first number by the second number and returns the quotient */
const divide = (a, b) => a/b;

//**Square root
// Return the square root of a number using Math object */
const sqrt = (num) => Math.sqrt(num);

//**Max
// Return the larger of two number using Math object */
const max = (a, b) => Math.max(a, b);

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    sqrt,
    max
};