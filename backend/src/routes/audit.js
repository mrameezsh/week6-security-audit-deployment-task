const express = require("express");
const { readAuditLogs } = require("../utils/auditLogger");

const auditRouter = express.Router();

auditRouter.get("/events", (req, res) => {
  res.json({
    success: true,
    events: readAuditLogs().slice(-50)
  });
});

auditRouter.get("/deployment-checklist", (req, res) => {
  res.json({
    success: true,
    checklist: [
      "NODE_ENV=production",
      "HTTPS configured at reverse proxy",
      "HSTS enabled",
      "CORS origin restricted",
      "Secrets stored outside code",
      "Docker runs as non-root",
      "Container image scanned",
      "Dependencies audited",
      "ZAP/Nikto/Lynis reports reviewed",
      "Final penetration test documented"
    ]
  });
});

module.exports = { auditRouter };
