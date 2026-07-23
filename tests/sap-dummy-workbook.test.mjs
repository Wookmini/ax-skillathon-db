import assert from "node:assert/strict";
import { access } from "node:fs/promises";

const workbookPath = new URL("../outputs/monthly-hr-sap-dummy.xlsx", import.meta.url);

await assert.doesNotReject(() => access(workbookPath));

console.log("SAP dummy workbook exists");
