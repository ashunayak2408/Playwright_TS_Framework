import * as XLSX from "xlsx";

export class ExcelReader {

  /**
   * Read entire sheet as JSON
   */
  static readSheet(
    filePath: string,
    sheetName: string
  ): Record<string, unknown>[] {

    const workbook = XLSX.readFile(filePath);

    const worksheet =
      workbook.Sheets[sheetName];

    if (!worksheet) {
      throw new Error(
        `Sheet ${sheetName} not found in ${filePath}`
      );
    }

    return XLSX.utils.sheet_to_json(worksheet);
  }

  /**
   * Read single row by index
   */
  static readRow(
    filePath: string,
    sheetName: string,
    rowIndex: number
  ): Record<string, unknown> {

    const data =
      this.readSheet(filePath, sheetName);

    return data[rowIndex];
  }

  /**
   * Read single cell value
   */
  static readCell(
    filePath: string,
    sheetName: string,
    cell: string
  ): unknown {

    const workbook = XLSX.readFile(filePath);

    const worksheet =
      workbook.Sheets[sheetName];

    if (!worksheet) {
      throw new Error(
        `Sheet ${sheetName} not found`
      );
    }

    return worksheet[cell]?.v;
  }
}
