const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "..", "..", "logs");
const logFile = path.join(logDir, "audit-events.jsonl");

function ensureLogDir() {
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
}

function writeAuditLog(event) {
  ensureLogDir();
  fs.appendFileSync(logFile, `${JSON.stringify(event)}\n`, "utf8");
}

function readAuditLogs() {
  ensureLogDir();

  if (!fs.existsSync(logFile)) {
    return [];
  }

  return fs
    .readFileSync(logFile, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      try {
        return JSON.parse(line);
      } catch {
        return { raw: line };
      }
    });
}

module.exports = { writeAuditLog, readAuditLogs };
