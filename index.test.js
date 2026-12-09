const test = require("node:test");
const assert = require("node:assert/strict");
const { add, sub, createServer } = require("./index");
const { resolve } = require("node:dns");

test("add() adds two numbers correctly", () => {
  assert.equal(add(2, 3), 5);
});

test("add() handles negative numbers", () => {
  assert.equal(add(-2, 5), 3);
});

test("sub() subtracts two numbers correctly", () => {
  assert.equal(sub(5, 3), 2);
});

test("GET /health returns 200 ok", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.deepEqual(body, { status: "ok" });
  } finally {
    server.close();
  }
});
