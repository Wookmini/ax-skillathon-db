const { createServer } = require("node:http");
const { dashboardV3Html } = require("./dashboard-v3-page.cjs");

createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(dashboardV3Html());
}).listen(3002, "127.0.0.1");
