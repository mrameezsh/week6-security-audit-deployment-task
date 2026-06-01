# Week 6 Video Script: 4–5 Minutes

## 0:00–0:30 Introduction

Assalamualaikum. This is my Week 6 final security audit and deployment security task. I performed security audits, checked OWASP Top 10 controls, hardened Docker deployment, enabled dependency scanning, and prepared the application for secure deployment.

## 0:30–1:10 Secure API Demo

Show:
- `npm run dev`
- `/health`
- `/api/security-status` without API key gives 401
- `/api/security-status` with API key gives 200

## 1:10–1:50 Security Headers and OWASP Top 10

Show:
- `curl -I http://localhost:5000/health`
- `docs/owasp-top-10-compliance-checklist.md`

## 1:50–2:40 Audit Tools

Show:
- ZAP command/report
- Nikto command/report
- Lynis command/report

## 2:40–3:30 Docker and Dependency Security

Show:
- Dockerfile
- docker-compose.yml
- Trivy scan command/report
- GitHub Actions workflow
- Dependabot config

## 3:30–4:20 Final Penetration Testing and Report

Show:
- `docs/final-penetration-testing-checklist.md`
- `security-reports/final-security-audit-report.md`

## 4:20–5:00 Conclusion

The application is secured, documented, audited, and prepared for deployment. Evidence screenshots and reports are included in the GitHub repository.
