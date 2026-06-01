# OWASP Top 10 Compliance Checklist

| OWASP ID | Risk | Control Implemented | Evidence |
|---|---|---|---|
| A01 | Broken Access Control | API key protected `/api/*` routes | 401 without key |
| A02 | Cryptographic Failures | HTTPS reverse proxy template + HSTS | Nginx template, HSTS header |
| A03 | Injection | Input validation and parameterized-query pattern | code review |
| A04 | Insecure Design | Least privilege and secure deployment checklist | final report |
| A05 | Security Misconfiguration | Helmet, CSP, HSTS, CORS, Docker hardening | headers screenshot |
| A06 | Vulnerable Components | npm audit, Dependabot, Trivy | audit screenshots |
| A07 | Identification/Auth Failures | API key auth and rate limiting | API tests |
| A08 | Software/Data Integrity Failures | GitHub Actions security workflow | `.github/workflows/security.yml` |
| A09 | Logging/Monitoring Failures | Audit logging route | `/api/audit/events` |
| A10 | SSRF | No server-side URL fetch endpoint exposed | code review |
