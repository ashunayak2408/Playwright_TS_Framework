import winston from "winston";
import path from "path";
import DailyRotateFile from "winston-daily-rotate-file";

class ApplicationLogger {
  private static _instance: ApplicationLogger;
  private readonly _logger: winston.Logger;

  private constructor() {
    this._logger = winston.createLogger({
      level: "info",
      format: winston.format.combine(
        winston.format.timestamp({ format: "HH:mm:ss DD-MM-YYYY" }),
        winston.format.errors({ stack: true }),
        winston.format.printf((info) => {
          const { timestamp, level, message, ...meta } = info;
          const baseLog = {
            timestamp,
            level: level.toUpperCase(),
            message,
            ...meta,
          };
          return JSON.stringify(baseLog);
        }),
      ),
      transports: [
        new winston.transports.Console(),
        new DailyRotateFile({
          dirname: path.join(__dirname, "../logs"), // Explicitly define the folder
          filename: "application-%DATE%.log", // Just the filename pattern
          datePattern: "YYYY-MM-DD",
          zippedArchive: true,
          maxSize: "20m",
          maxFiles: "7d",
        }),
        new DailyRotateFile({
          dirname: path.join(__dirname, "../logs"), // Explicitly define the folder
          filename: "error-%DATE%.log", // Just the filename pattern
          datePattern: "YYYY-MM-DD",
          zippedArchive: true,
          maxSize: "20m",
          maxFiles: "7d",
          level: "error",
        }),
      ],
    });
  }

  static getInstance(): ApplicationLogger {
    if (!ApplicationLogger._instance) {
      ApplicationLogger._instance = new ApplicationLogger();
    }
    return ApplicationLogger._instance;
  }

  get logger(): winston.Logger {
    return this._logger;
  }
}

export const logger = ApplicationLogger.getInstance().logger; 
//export default ApplicationLogger;
