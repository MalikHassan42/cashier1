import * as XLSX from 'xlsx';

export interface ExcelSheet {
  name: string;
  data: any[];
}

/**
 * Export a single dataset to an Excel file.
 * @param fileName The name of the file (without extension)
 * @param data Array of objects to export
 * @param sheetName Name of the worksheet
 */
export const exportSingleSheet = (fileName: string, data: any[], sheetName: string = "Report") => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  
  // Adjust column width based on data keys (simple auto-width approximation)
  if (data.length > 0) {
    const keys = Object.keys(data[0]);
    const wscols = keys.map(k => ({ wch: Math.max(k.length + 5, 20) }));
    worksheet['!cols'] = wscols;
  }

  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

/**
 * Export multiple datasets to a single Excel file with multiple sheets.
 * @param fileName The name of the file (without extension)
 * @param sheets Array of ExcelSheet objects { name, data }
 */
export const exportMultiSheet = (fileName: string, sheets: ExcelSheet[]) => {
  const workbook = XLSX.utils.book_new();

  sheets.forEach(sheet => {
    const worksheet = XLSX.utils.json_to_sheet(sheet.data);
    
    // Auto-width
    if (sheet.data.length > 0) {
      const keys = Object.keys(sheet.data[0]);
      const wscols = keys.map(k => ({ wch: Math.max(k.length + 5, 20) }));
      worksheet['!cols'] = wscols;
    }

    XLSX.utils.book_append_sheet(workbook, worksheet, sheet.name);
  });

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};