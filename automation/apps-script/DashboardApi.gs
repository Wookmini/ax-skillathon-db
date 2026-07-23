function doGet() {
  const masterSpreadsheetId = PropertiesService.getScriptProperties().getProperty('MASTER_SPREADSHEET_ID');
  if (!masterSpreadsheetId) throw new Error('SOURCE_FOLDER_ID와 MASTER_SPREADSHEET_ID를 설정하세요.');
  const sheet = SpreadsheetApp.openById(masterSpreadsheetId).getSheetByName('월별_조직현황');
  const values = sheet.getDataRange().getDisplayValues();
  const [headers, ...rows] = values;
  const data = rows.map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index]])));
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
