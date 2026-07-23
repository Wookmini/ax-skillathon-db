import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";
import { syntheticSapRows, organizationUnits, movementEvents, reviewItems, dashboardSnapshots } from "../app/data/hr-dashboard-data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(root, "outputs");
const outputPath = path.join(outputDir, "monthly-hr-sap-dummy.xlsx");

const statusLabel = { active: "재직", leave: "휴직" };
const divisionName = { D01: "제품개발실", D02: "설계검증실", D03: "사업운영담당", D04: "경영지원담당" };
const teamName = Object.fromEntries(organizationUnits.map((unit) => [unit.code, unit.team]));
const roleName = { ARCH: "시스템 아키텍처", RTL: "RTL 설계", IP: "IP 개발", DV: "기능 검증", FW: "펌웨어 개발", QR: "품질·신뢰성", PM: "제품 기획", FAE: "고객 기술지원", SCM: "공급 운영", HR: "피플 운영", FIN: "재무·회계", STR: "경영기획" };

function decorateHeader(range) {
  range.format = { fill: "#17365D", font: { bold: true, color: "#FFFFFF" }, horizontalAlignment: "center", verticalAlignment: "center", wrapText: true, borders: { preset: "outside", style: "thin", color: "#A6A6A6" } };
}

function writeTable(sheet, start, rows, widths) {
  const endRow = rows.length;
  const endCol = String.fromCharCode(64 + rows[0].length);
  sheet.getRange(`${start}:${endCol}${endRow}`).values = rows;
  decorateHeader(sheet.getRange(`${start}:${endCol}1`));
  sheet.getRange(`A1:${endCol}${endRow}`).format.borders = { preset: "inside", style: "thin", color: "#D9E2F3" };
  widths.forEach((width, index) => { sheet.getRangeByIndexes(0, index, endRow, 1).format.columnWidth = width; });
  sheet.freezePanes.freezeRows(1);
  sheet.showGridLines = false;
}

const workbook = Workbook.create();
const guide = workbook.worksheets.add("안내");
guide.getRange("A1:F1").merge();
guide.getRange("A1").values = [["C-Level 월간 HR Report | 합성 SAP 인사정보 더미"]];
guide.getRange("A1").format = { fill: "#17365D", font: { bold: true, color: "#FFFFFF", size: 16 }, horizontalAlignment: "center" };
guide.getRange("A3:B8").values = [["구분", "내용"], ["데이터 성격", "모든 인원은 합성 식별자(SYN-001~SYN-200)이며 실제 개인정보가 아닙니다."], ["기준일", "2026-06-30"], ["집계 기간", "매월 1일~말일"], ["현원 규칙", "일반 휴직 포함, 장기휴직은 사람 검토 후 현원 제외"], ["업로드 대상", "Google Drive 지정 폴더 → Google Sheets 누적 원장"]];
decorateHeader(guide.getRange("A3:B3")); guide.getRange("A3:B8").format.wrapText = true; guide.getRange("A:A").format.columnWidth = 18; guide.getRange("B:B").format.columnWidth = 72;

const raw = workbook.worksheets.add("SAP_RAW_2026-06");
const rawRows = [["기준일", "합성 인원 ID", "재직상태", "휴직구분", "대조직 코드", "중조직 코드", "소조직 코드", "직무 코드", "입사일"]].concat(syntheticSapRows.map((row) => [row.snapshotDate, row.recordId, row.employmentStatus, row.leaveType, row.divisionCode, row.teamCode, row.partCode, row.jobCode, row.hireDate]));
writeTable(raw, "A1", rawRows, [14, 16, 12, 16, 14, 14, 14, 14, 14]);
raw.getRange("A2:A201").format.numberFormat = "yyyy-mm-dd"; raw.getRange("I2:I201").format.numberFormat = "yyyy-mm-dd";

const org = workbook.worksheets.add("조직기준정보");
const orgRows = [["대조직 코드", "대조직", "중조직 코드", "중조직", "소조직", "TO", "직무·기능 역할"]].concat(organizationUnits.map((unit) => [unit.divisionCode ?? ({T01:"D01",T02:"D01",T03:"D01",T04:"D02",T05:"D02",T06:"D02",T07:"D03",T08:"D03",T09:"D03",T10:"D04",T11:"D04",T12:"D04"}[unit.code]), divisionName[unit.divisionCode] ?? unit.division, unit.code, unit.team, unit.part, unit.to, unit.role]));
writeTable(org, "A1", orgRows, [14, 18, 14, 22, 26, 10, 40]);

const movement = workbook.worksheets.add("월별변동_2026-04_06");
const movementRows = [["발생일", "변동유형", "합성 ID", "조직 코드/변경사항", "비고"]].concat(movementEvents.map((event) => [event.date, event.type, event.recordId, event.organization, event.note || ""]));
writeTable(movement, "A1", movementRows, [14, 16, 16, 34, 28]); movement.getRange("A2:A11").format.numberFormat = "yyyy-mm-dd";

const review = workbook.worksheets.add("장기휴직_검토");
const reviewRows = [["합성 ID", "조직", "검토 상태", "현원 반영", "비고"]].concat(reviewItems.map((item) => [item.recordId, item.organization, item.status, item.outcome, "피플팀 확인 필요"]));
writeTable(review, "A1", reviewRows, [16, 18, 16, 18, 28]);

const dashboard = workbook.worksheets.add("월별_조직현황");
const dashRows = [["기준일", "대조직", "중조직", "TO", "SAP 재직·휴직", "장기휴직 제외", "현원", "TO 대비", "비율", "입사", "퇴사", "비고"]];
dashboardSnapshots.forEach((snapshot) => snapshot.teams.forEach((team) => dashRows.push([snapshot.month, team.division, team.team, team.to, team.rawHeadcount, team.reviewedLongLeaveExclusions, team.adjustedHeadcount, team.headcountGap, team.toRate / 100, "", "", ""])));
writeTable(dashboard, "A1", dashRows, [14, 18, 22, 10, 14, 16, 10, 12, 12, 10, 10, 24]);
dashboard.getRange("A2:A37").format.numberFormat = "yyyy-mm-dd"; dashboard.getRange("I2:I37").format.numberFormat = "0.0%";

await fs.mkdir(outputDir, { recursive: true });
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
console.log(outputPath);
