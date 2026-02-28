import fs from "fs";

export class PropertiesReader {

  private static cache: Record<string, string> = {};

  /**
   * Load properties file
   */
  static load(filePath: string) {

    const content =
      fs.readFileSync(filePath, "utf-8");

    const lines =
      content.split("\n");

    const result: Record<string, string> = {};

    for (const line of lines) {

      const trimmed =
        line.trim();

      if (
        !trimmed ||
        trimmed.startsWith("#")
      ) {
        continue;
      }

      const [key, ...valueParts] =
        trimmed.split("=");

      result[key.trim()] =
        valueParts.join("=").trim();
    }

    this.cache = result;
  }

  /**
   * Get value by key
   */
  static get(key: string): string {

    if (!this.cache[key]) {
      throw new Error(
        `Property ${key} not found`
      );
    }

    return this.cache[key];
  }

  /**
   * Get all properties
   */
  static getAll() {
    return this.cache;
  }
}
