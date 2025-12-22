import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import path from "path";

// Define log levels
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

// Define colors for each level
const colors = {
  error: "red",
  warn: "yellow",
  info: "green",
  http: "magenta",
  debug: "blue",
};

winston.addColors(colors);

// Determine log level based on environment
const level = () => {
  const env = process.env.NODE_ENV || "development";
  return env === "development" ? "debug" : "info";
};

// Custom format for masking sensitive data
const maskSensitiveData = winston.format((info) => {
  if (info.message) {
    // Mask passwords
    info.message = info.message.replace(
      /"password"\s*:\s*"[^"]*"/gi,
      '"password": "[REDACTED]"'
    );
    // Mask tokens
    info.message = info.message.replace(
      /Bearer\s+[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*/gi,
      "Bearer [TOKEN]"
    );
    // Mask JWT tokens in JSON
    info.message = info.message.replace(
      /"token"\s*:\s*"[^"]*"/gi,
      '"token": "[TOKEN]"'
    );
  }
  return info;
});

// Console format (colorized for development)
const consoleFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  maskSensitiveData(),
  winston.format.colorize({ all: true }),
  winston.format.printf(
    ({ timestamp, level, message, requestId, userId, ...meta }) => {
      let log = `${timestamp} [${level}]`;
      if (requestId) log += ` [${requestId}]`;
      if (userId) log += ` [user:${userId}]`;
      log += `: ${message}`;
      if (Object.keys(meta).length > 0) {
        log += ` ${JSON.stringify(meta)}`;
      }
      return log;
    }
  )
);

// File format (JSON for production)
const fileFormat = winston.format.combine(
  winston.format.timestamp(),
  maskSensitiveData(),
  winston.format.json()
);

// Create logs directory path (use process.cwd() which works everywhere)
const logsDir = path.join(process.cwd(), "logs");

// Define transports
const transports = [
  // Console transport (always active)
  new winston.transports.Console({
    format: consoleFormat,
  }),
];

// Add file transports only in production or if explicitly enabled
if (
  process.env.NODE_ENV === "production" ||
  process.env.ENABLE_FILE_LOGS === "true"
) {
  // Daily rotate file for all logs
  transports.push(
    new DailyRotateFile({
      filename: path.join(logsDir, "combined-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "14d",
      format: fileFormat,
    })
  );

  // Daily rotate file for errors only
  transports.push(
    new DailyRotateFile({
      filename: path.join(logsDir, "error-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "14d",
      level: "error",
      format: fileFormat,
    })
  );
}

// Create the logger
const logger = winston.createLogger({
  level: level(),
  levels,
  transports,
  // Silent in test environment to avoid noise
  silent: process.env.NODE_ENV === "test",
});

// Helper methods for structured logging
logger.logRequest = (req, res, responseTime) => {
  if (process.env.NODE_ENV === "test") return;

  const { method, originalUrl, ip } = req;
  const userAgent = req.get("user-agent") || "unknown";
  const statusCode = res.statusCode;
  const userId = req.user?._id || "anonymous";
  const requestId = req.requestId || "no-id";

  const logLevel =
    statusCode >= 500 ? "error" : statusCode >= 400 ? "warn" : "http";

  logger.log({
    level: logLevel,
    message: `${method} ${originalUrl} ${statusCode} ${responseTime}ms`,
    requestId,
    userId,
    method,
    url: originalUrl,
    statusCode,
    responseTime,
    ip,
    userAgent,
  });
};

logger.logAuth = (event, userId, details = {}) => {
  if (process.env.NODE_ENV === "test") return;
  logger.info(`Auth: ${event}`, { userId, ...details });
};

logger.logDatabase = (event, details = {}) => {
  if (process.env.NODE_ENV === "test") return;
  logger.info(`Database: ${event}`, details);
};

logger.logError = (error, req = null) => {
  if (process.env.NODE_ENV === "test") return;

  const errorInfo = {
    message: error.message,
    stack: error.stack,
    name: error.name,
  };

  if (req) {
    errorInfo.requestId = req.requestId;
    errorInfo.method = req.method;
    errorInfo.url = req.originalUrl;
    errorInfo.userId = req.user?._id;
  }

  logger.error(`Error: ${error.message}`, errorInfo);
};

export default logger;
