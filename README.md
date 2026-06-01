# Week 6: Advanced Security Audits & Final Deployment Security

Complete Week 6 package for the cybersecurity internship task.

## What is included

- Secure Node.js/Express API
- API key authentication
- Rate limiting
- CORS restrictions
- Helmet security headers, CSP and HSTS
- Dockerfile with non-root user
- Hardened `docker-compose.yml`
- Nginx HTTPS reverse-proxy template
- OWASP ZAP, Nikto, Lynis, Trivy command guides
- npm audit and GitHub Actions security workflow
- Dependabot configuration
- Final security audit report template
- OWASP Top 10 checklist
- Final penetration testing checklist
- 4–5 minute video script

## Quick start

```powershell
cd backend
Copy-Item .env.example .env -Force
npm.cmd install
npm.cmd run dev
```

Test:

```powershell
curl.exe -i http://localhost:5000/health
curl.exe -i -H "x-api-key: test-api-key-123" http://localhost:5000/api/security-status
curl.exe -I http://localhost:5000/health
```

## Safety

Run ZAP, Nikto, Lynis, Trivy, Burp or any penetration testing tool only on your own local/staging application or systems where you have permission.
