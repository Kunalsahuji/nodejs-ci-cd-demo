const test = require("node:test");
const assert = require("node:assert/strict");
const { add, sub } = require("./index");

test("add() adds two numbers correctly", () => {
  assert.equal(add(2, 3), 5);
});

test("add() handles negative numbers", () => {
  assert.equal(add(-2, 5), 3);
});

test("sub() subtracts two numbers correctly", () => {
  assert.equal(sub(5, 3), 2);
});
