/**
 * Drive 폴더의 월별 SAP XLSX를 Google Sheets 누적 원장으로 반영한다.
 * Script Properties: SOURCE_FOLDER_ID, MASTER_SPREADSHEET_ID
 */
function syncMonthlySapFiles() {
  const sourceFolderId = PropertiesService.getScriptProperties().getProperty('SOURCE_FOLDER_ID');
  const masterSpreadsheetId = PropertiesService.getScriptProperties().getProperty('MASTER_SPREADSHEET_ID');
  if (!sourceFolderId || !masterSpreadsheetId) throw new Error('SOURCE_FOLDER_ID와 MASTER_SPREADSHEET_ID를 설정하세요.');
  const master = SpreadsheetApp.openById(masterSpreadsheetId);
  const files = DriveApp.getFolderById(sourceFolderId).getFilesByType(MimeType.MICROSOFT_EXCEL);
  while (files.hasNext()) {
    const file = files.next();
    const source = SpreadsheetApp.open(Drive.Files.copy({ title: `TEMP_${file.getName()}` }, file.getId()));
    const raw = source.getSheetByName('SAP_RAW_2026-06');
    if (!raw) { DriveApp.getFileById(source.getId()).setTrashed(true); continue; }
    const snapshot = raw.getRange('A2').getDisplayValue();
    const tabName = `SAP_RAW_${snapshot.replaceAll('-', '').slice(0, 6)}`;
    const existing = master.getSheetByName(tabName);
    if (existing) master.deleteSheet(existing);
    raw.copyTo(master).setName(tabName);
    DriveApp.getFileById(source.getId()).setTrashed(true);
  }
}

function createMonthlyTrigger() {
  ScriptApp.newTrigger('syncMonthlySapFiles').timeBased().onMonthDay(1).atHour(8).create();
}
