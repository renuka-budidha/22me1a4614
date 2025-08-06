// src/middleware/logger.js
const logger = (message, data = null) => {
  // Middleware could eventually send logs to a server, filter, etc.
  if (data !== null) {
    window.localStorage.setItem(`log_${Date.now()}`, JSON.stringify({ message, data }));
  }
  // For demo, we'll log to localStorage
};

export default logger;
