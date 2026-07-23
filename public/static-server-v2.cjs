const { createServer } = require("node:http");
const { readFileSync } = require("node:fs");

const page = readFileSync("dashboard-v2.html");

createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(page);
}).listen(3001, "127.0.0.1");
