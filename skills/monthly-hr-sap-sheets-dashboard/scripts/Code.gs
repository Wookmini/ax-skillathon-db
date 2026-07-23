function syncMonthlySapFiles() {
  const sourceFolderId = PropertiesService.getScriptProperties().getProperty('SOURCE_FOLDER_ID');
  const masterSpreadsheetId = PropertiesService.getScriptProperties().getProperty('MASTER_SPREADSHEET_ID');
  if (!sourceFolderId || !masterSpreadsheetId) throw new Error('Set SOURCE_FOLDER_ID and MASTER_SPREADSHEET_ID.');
  const master = SpreadsheetApp.openById(masterSpreadsheetId);
  const files = DriveApp.getFolderById(sourceFolderId).getFilesByType(MimeType.MICROSOFT_EXCEL);
  while (files.hasNext()) {
    const file = files.next();
    const temp = SpreadsheetApp.open(Drive.Files.copy({ title: `TEMP_${file.getName()}` }, file.getId()));
    const raw = temp.getSheetByName('SAP_RAW_2026-06');
    if (!raw) continue;
    const snapshot = raw.getRange('A2').getDisplayValue();
    const tabName = `SAP_RAW_${snapshot.replaceAll('-', '').slice(0, 6)}`;
    const existing = master.getSheetByName(tabName);
    if (existing) master.deleteSheet(existing);
    raw.copyTo(master).setName(tabName);
    DriveApp.getFileById(temp.getId()).setTrashed(true);
  }
}

function createMonthlyTrigger() {
  ScriptApp.newTrigger('syncMonthlySapFiles').timeBased().onMonthDay(1).atHour(8).create();
}
