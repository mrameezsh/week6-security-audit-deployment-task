require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const morgan = require("morgan");
const { generalLimiter, strictLimiter } = require("./middleware/rateLimiters");
const { corsOptions } = require("./middleware/corsOptions");
const { requireApiKey } = require("./middleware/apiKeyAuth");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandlers");
const { securityStatusRouter } = require("./routes/securityStatus");
const { auditRouter } = require("./routes/audit");
const { writeAuditLog } = require("./utils/auditLogger");

const app = express();
const port = Number(process.env.PORT || 5000);

if (process.env.TRUST_PROXY === "true") {
  app.set("trust proxy", 1);
}

app.disable("x-powered-by");

app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: false, limit: "50kb" }));
app.use(compression());
app.use(morgan("combined"));

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: []
      }
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    },
    referrerPolicy: { policy: "no-referrer" },
    crossOriginResourcePolicy: { policy: "same-origin" },
    frameguard: { action: "sameorigin" },
    noSniff: true
  })
);

app.use(cors(corsOptions));
app.use(generalLimiter);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "Week 6 Security Audit API",
    status: "healthy",
    timestamp: new Date().toISOString(),
    securityControls: {
      helmet: true,
      csp: true,
      hsts: true,
      cors: true,
      rateLimiting: true,
      apiKeyAuth: true,
      dockerHardened: true,
      dependencyScanning: true
    }
  });
});

app.get("/api/public-security-summary", (req, res) => {
  res.json({
    success: true,
    summary: "Public summary endpoint for ZAP/Nikto smoke testing.",
    controls: ["CSP", "HSTS", "CORS", "Rate Limiting", "Secure Dockerfile"]
  });
});

app.use("/api", strictLimiter, requireApiKey, securityStatusRouter);
app.use("/api/audit", strictLimiter, requireApiKey, auditRouter);

app.post("/api/audit-event", strictLimiter, requireApiKey, (req, res) => {
  const event = {
    type: "manual_audit_event",
    ip: req.ip,
    userAgent: req.get("user-agent"),
    body: req.body,
    createdAt: new Date().toISOString()
  };

  writeAuditLog(event);

  res.status(201).json({
    success: true,
    message: "Audit event logged.",
    event
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Week 6 Security Audit API running on http://localhost:${port}`);
});
