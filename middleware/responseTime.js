import logger from "../utils/logger.js";

/**
 * Metrics collection for response time monitoring
 */
class MetricsCollector {
  constructor(maxSamples = 100) {
    this.responseTimes = [];
    this.maxSamples = maxSamples;
    this.requestCounts = {};
    this.errorCounts = {};
    this.startTime = Date.now();
  }

  addResponseTime(time, endpoint, statusCode) {
    // Add to response times array (circular buffer)
    this.responseTimes.push(time);
    if (this.responseTimes.length > this.maxSamples) {
      this.responseTimes.shift();
    }

    // Track request counts by endpoint
    this.requestCounts[endpoint] = (this.requestCounts[endpoint] || 0) + 1;

    // Track error counts
    if (statusCode >= 400) {
      this.errorCounts[endpoint] = (this.errorCounts[endpoint] || 0) + 1;
    }
  }

  getPercentile(p) {
    if (this.responseTimes.length === 0) return 0;
    const sorted = [...this.responseTimes].sort((a, b) => a - b);
    const index = Math.ceil((p / 100) * sorted.length) - 1;
    return sorted[Math.max(0, index)];
  }

  getStats() {
    const times = this.responseTimes;
    if (times.length === 0) {
      return { avg: 0, p50: 0, p95: 0, p99: 0, count: 0 };
    }

    const sum = times.reduce((a, b) => a + b, 0);
    return {
      avg: Math.round(sum / times.length),
      p50: this.getPercentile(50),
      p95: this.getPercentile(95),
      p99: this.getPercentile(99),
      count: times.length,
    };
  }

  getUptime() {
    return Math.round((Date.now() - this.startTime) / 1000);
  }

  getMetrics() {
    return {
      responseTime: this.getStats(),
      requestCounts: this.requestCounts,
      errorCounts: this.errorCounts,
      uptime: this.getUptime(),
    };
  }
}

// Singleton instance
export const metrics = new MetricsCollector(100);

/**
 * Response time middleware
 * Adds X-Response-Time header and logs slow requests
 */
export const responseTime = (req, res, next) => {
  const startTime = process.hrtime();

  // Override res.end to capture response time before sending
  const originalEnd = res.end;
  res.end = function (...args) {
    const diff = process.hrtime(startTime);
    const time = Math.round(diff[0] * 1e3 + diff[1] / 1e6); // Convert to ms

    // Set response time header (before response is finalized)
    if (!res.headersSent) {
      res.setHeader("X-Response-Time", `${time}ms`);
    }

    // Track metrics
    const endpoint = `${req.method} ${req.route?.path || req.path}`;
    metrics.addResponseTime(time, endpoint, res.statusCode);

    // Log slow requests (>1000ms)
    if (time > 1000) {
      logger.warn(
        `Slow request: ${req.method} ${req.originalUrl} took ${time}ms`,
        {
          requestId: req.requestId,
          responseTime: time,
          statusCode: res.statusCode,
        }
      );
    }

    // Alert-worthy threshold (>2000ms)
    if (time > 2000) {
      logger.error(
        `ALERT: Very slow request: ${req.method} ${req.originalUrl} took ${time}ms`,
        {
          requestId: req.requestId,
          responseTime: time,
          statusCode: res.statusCode,
        }
      );
    }

    // Call original end
    return originalEnd.apply(this, args);
  };

  next();
};
