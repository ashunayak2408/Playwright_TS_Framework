import fs from "fs";
import { parse } from "csv-parse/sync";

export class CsvReader {

  /**
   * Read CSV file and return JSON array
   */
  static readCsv(
    filePath: string
  ): Record<string, unknown>[] {

    const fileContent =
      fs.readFileSync(filePath, "utf-8");

    const records =
      parse(fileContent, {
        columns: true,      // first row = headers
        skip_empty_lines: true,
        trim: true
      }) as Record<string, unknown>[];

    return records;
  }

  /**
   * Read single row by index
   */
  static readRow(
    filePath: string,
    index: number
  ): Record<string, unknown> {

    const data = this.readCsv(filePath);
    return data[index];
  }

  /**
   * Read column values
   */
  static readColumn(
    filePath: string,
    columnName: string
  ): unknown[] {

    const data = this.readCsv(filePath);

    return data.map(row => row[columnName]);
  }
}
