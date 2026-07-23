const { readFileSync } = require("node:fs");
const { join } = require("node:path");

function dashboardV3Html() {
  const source = readFileSync(join(__dirname, "dashboard-v2.html"), "utf8");
  return source.replace(
    "document.querySelectorAll('.view').forEach(view=>view.hidden=view.dataset.view!==active)};}",
    "document.querySelectorAll('.view').forEach(view=>{view.hidden=view.dataset.view!==active;});});",
  );
}

module.exports = { dashboardV3Html };
