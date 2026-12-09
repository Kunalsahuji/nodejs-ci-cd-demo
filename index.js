const http = require("http");
function add(a, b) {
  return a + b;
}
function sub(a, b) {
  return a - b;
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "CI?CD Node.js app is running!",
        sampleAdd: add(2, 3),
      }),
    );
  });
}
if (require.main === module) {
  const port = process.env.PORT || 3000;
  const server = createServer();
  server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

module.exports = { add, sub, createServer };
