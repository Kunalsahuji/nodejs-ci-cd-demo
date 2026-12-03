const test = require("node:test");
const assert = require("node:assert/strict");
const { add, sub} = require("./index");

test("add() adds two numbers correctly", () => {
  assert.equal(add(2, 3), 5);
});

test("subtract() subtracts two numbers correctly", () => {
  assert.equal(sub(5, 3), 2);
});