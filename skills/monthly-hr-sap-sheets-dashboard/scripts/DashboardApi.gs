function doGet() {
  const masterSpreadsheetId = PropertiesService.getScriptProperties().getProperty('MASTER_SPREADSHEET_ID');
  if (!masterSpreadsheetId) throw new Error('Set MASTER_SPREADSHEET_ID.');
  const sheet = SpreadsheetApp.openById(masterSpreadsheetId).getSheetByName('월별_조직현황');
  const values = sheet.getDataRange().getDisplayValues();
  const [headers, ...rows] = values;
  const data = rows.map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index]])));
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
