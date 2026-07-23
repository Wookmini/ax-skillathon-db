const { createServer } = require("node:http");
const { readFileSync } = require("node:fs");

const page = readFileSync("dashboard.html");

createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(page);
}).listen(3000, "127.0.0.1");
