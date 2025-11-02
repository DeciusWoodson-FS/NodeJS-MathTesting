//Import functions from math.js
const {add, subtract, multiply, divide, sqrt, max} = require("./math");

//Group tests together using describe
describe("Math Module", () =>{

    //Test for addtion
test("Should add two numbers", () => {
    expect(add(1, 2)).toBe(3);
});

    //Test for Subtraction
test("Should subtract two numbers", () => {
    expect(subtract(5, 2)).toBe(3);
});

    //Test for muplication
test("Should mutiply two numbers", () => {
    expect(multiply(3, 4)).toBe(12);
});

    //Test for division
test("Should divide two numbers", () => {
    expect(divide(10, 2)).toBe(5);
});

    //Test for square root using Math Object
test("Should return the square root of a number", () => {
    expect(sqrt(9)).toBe(3);
});

    //Test for max using Math Object
test("Should return the greater of the two numbers", () => {
    expect(max(5, 10)).toBe(10);
});

});