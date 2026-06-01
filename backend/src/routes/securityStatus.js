const express = require("express");

const securityStatusRouter = express.Router();

securityStatusRouter.get("/security-status", (req, res) => {
  res.json({
    success: true,
    project: "Week 6 Final Deployment Security",
    status: "secured",
    controls: {
      apiAuthentication: "API key middleware enabled",
      rateLimiting: "General and strict limiters enabled",
      cors: "Allowed origins only",
      csp: "Helmet Content Security Policy enabled",
      hsts: "Strict Transport Security enabled",
      dependencyScanning: "npm audit + GitHub Actions configured",
      dockerSecurity: "Non-root Dockerfile + hardened docker-compose",
      auditReports: "ZAP, Nikto, Lynis, Trivy report templates included",
      owaspTop10: "Checklist included in docs and report"
    },
    evidenceRequired: [
      "npm audit screenshot",
      "ZAP scan report",
      "Nikto report",
      "Lynis audit",
      "Trivy image scan",
      "Docker build/run screenshot",
      "Final audit report",
      "4-5 minute video"
    ]
  });
});

securityStatusRouter.get("/owasp-top-10", (req, res) => {
  res.json({
    success: true,
    checklist: [
      { id: "A01", name: "Broken Access Control", status: "API key and route protection implemented" },
      { id: "A02", name: "Cryptographic Failures", status: "HTTPS/HSTS template included for deployment" },
      { id: "A03", name: "Injection", status: "Input validation and parameterized pattern documented" },
      { id: "A04", name: "Insecure Design", status: "Secure design checklist included" },
      { id: "A05", name: "Security Misconfiguration", status: "Helmet, CSP, HSTS, CORS, Docker hardening enabled" },
      { id: "A06", name: "Vulnerable and Outdated Components", status: "npm audit, Dependabot, Trivy configured" },
      { id: "A07", name: "Identification and Authentication Failures", status: "API key requirement and rate limits" },
      { id: "A08", name: "Software and Data Integrity Failures", status: "GitHub Actions workflow included" },
      { id: "A09", name: "Security Logging and Monitoring Failures", status: "Audit logging route included" },
      { id: "A10", name: "Server-Side Request Forgery", status: "No server-side URL fetch feature exposed" }
    ]
  });
});

module.exports = { securityStatusRouter };
