import { v4 as uuidv4 } from "uuid";
import logger from "../utils/logger.js";

/**
 * Request logging middleware
 * Adds request ID, logs request/response, and tracks response time
 */
export const requestLogger = (req, res, next) => {
  // Generate unique request ID
  req.requestId = uuidv4();

  // Add request ID to response headers
  res.setHeader("X-Request-ID", req.requestId);

  // Record start time
  const startTime = Date.now();

  // Log when response finishes
  res.on("finish", () => {
    const responseTime = Date.now() - startTime;
    logger.logRequest(req, res, responseTime);
  });

  next();
};
