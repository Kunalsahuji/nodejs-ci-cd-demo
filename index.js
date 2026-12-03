function add(a, b) {
  return a + b;
}
function sub(a, b) {
  return a - b;
}

if (require.main === module) {
  console.log("App running! 2 + 3 =", add(2, 3));
  console.log("5 - 3 =", sub(5, 3));
}

module.exports = { add, sub };
