const test = require("node:test");
const assert = require("node:assert/strict");
const { add } = require("./index");

test("add() adds two numbers correctly", () => {
  assert.equal(add(2, 3), 5);
});
