# Final Penetration Testing Checklist

Run these tests only on your own local or staging environment.

| Test | Command/Tool | Expected Result | Status |
|---|---|---|---|
| Health check | `curl /health` | 200 OK | Pending |
| API without key | `curl /api/security-status` | 401 Unauthorized | Pending |
| API with key | `curl -H x-api-key` | 200 OK | Pending |
| Security headers | `curl -I /health` | CSP/HSTS present | Pending |
| CORS blocked origin | curl Origin evil.com | 403 blocked | Pending |
| Rate limiting | repeated requests | 429 after limit | Pending |
| Dependency scan | `npm audit` | no high/critical or documented | Pending |
| Docker image scan | `trivy image` | no high/critical or documented | Pending |
| ZAP baseline | ZAP Docker | report reviewed | Pending |
| Nikto scan | Nikto | report reviewed | Pending |
| Lynis audit | Lynis | hardening notes reviewed | Pending |
