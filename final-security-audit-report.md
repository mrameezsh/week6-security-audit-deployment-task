# Final Security Audit Report

## Project

Week 6 Security Audit and Deployment Hardening Project

## Scope

|Item|Detail|
|-|-|
|Target|`http://localhost:5000`|
|Environment|Local/Staging|
|Date|June 2026|
|Authorization|Local project owner authorized testing only|

## Executive Summary

The application was reviewed for security controls, deployment hardening, dependency vulnerabilities, container vulnerabilities, and OWASP Top 10 alignment. Security controls include API key authentication, rate limiting, CORS restrictions, CSP, HSTS, secure Docker settings, dependency auditing, and audit logging.

## Tools Used

|Tool|Purpose|Report/Evidence|
|-|-|-|
|OWASP ZAP|Web application baseline scan|`zap-report.html`|
|Nikto|Web server misconfiguration scan|`nikto-report.html`|
|Lynis|Linux system audit|`lynis-report.txt`|
|Trivy|Docker image vulnerability scan|`trivy-image-report.txt`|
|npm audit|Node.js dependency scan|screenshot/output|
|curl|Manual API and header verification|screenshots|
|Burp Suite|Manual security testing|screenshots|

## Security Controls Implemented

|Control|Status|Evidence|
|-|-|-|
|API key authentication|Implemented|`/api/security-status` requires `x-api-key`|
|Rate limiting|Implemented|`RateLimit` headers|
|CORS restrictions|Implemented|blocked unauthorized origins|
|CSP|Implemented|`Content-Security-Policy` header|
|HSTS|Implemented|`Strict-Transport-Security` header|
|Docker non-root user|Implemented|`backend/Dockerfile`|
|Docker runtime hardening|Implemented|`docker-compose.yml`|
|Dependency scanning|Implemented|`npm audit`, GitHub Actions|
|Container scanning|Implemented|Trivy command/report|
|Security audit docs|Implemented|this report and docs folder|

## OWASP Top 10 Mapping

|OWASP ID|Category|Implementation|
|-|-|-|
|A01|Broken Access Control|Protected API routes with API key middleware|
|A02|Cryptographic Failures|HTTPS reverse proxy template and HSTS|
|A03|Injection|Input validation and prepared-statement pattern|
|A04|Insecure Design|Least privilege and secure deployment checklist|
|A05|Security Misconfiguration|Helmet, CSP, HSTS, CORS, Docker hardening|
|A06|Vulnerable and Outdated Components|npm audit, Dependabot, Trivy|
|A07|Identification and Authentication Failures|API key + rate limiting|
|A08|Software and Data Integrity Failures|GitHub Actions security workflow|
|A09|Security Logging and Monitoring Failures|Audit event logging|
|A10|SSRF|No server-side URL fetch functionality exposed|

## Findings

|ID|Tool|Finding|Severity|Status|Fix/Notes|
|-|-|-|-|-|-|
|F-01|ZAP|Pending after scan|TBD|Pending|Attach ZAP report|
|F-02|Nikto|Pending after scan|TBD|Pending|Attach Nikto report|
|F-03|Lynis|Pending after scan|TBD|Pending|Attach Lynis report|
|F-04|Trivy|Pending after scan|TBD|Pending|Attach Trivy report|
|F-05|npm audit|Pending after scan|TBD|Pending|Attach npm audit output|

## Manual Test Results

|Test|Expected|Actual|Status|
|-|-|-|-|
|`/health`|200 OK|Pending|Pending|
|`/api/security-status` without key|401 Unauthorized|Pending|Pending|
|`/api/security-status` with key|200 OK|Pending|Pending|
|Security headers|CSP/HSTS present|Pending|Pending|
|Docker build|successful|Pending|Pending|
|Trivy scan|reviewed|Pending|Pending|

## Screenshots/Evidence

Place screenshots in:

```text
evidence-screenshots/
```

Required screenshots:

1. API running
2. Health route 200 OK
3. Protected route 401 without key
4. Protected route 200 with key
5. Security headers
6. npm audit
7. Docker build
8. Trivy scan
9. ZAP report
10. Nikto report
11. Lynis report
12. GitHub Actions workflow
13. Final video proof

## Final Conclusion

After audit tools are executed and findings are reviewed, update this section with final deployment readiness. Any remaining vulnerabilities must be fixed or documented as accepted risk.

