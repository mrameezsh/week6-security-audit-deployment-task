# Week 6 Step-by-Step Guide

## Objective

Complete advanced security audits and prepare the app for secure deployment.

## Step 1: Run the secure app

```powershell
cd backend
Copy-Item .env.example .env -Force
npm.cmd install
npm.cmd run dev
```

## Step 2: Test API and headers

```powershell
curl.exe -i http://localhost:5000/health
curl.exe -i http://localhost:5000/api/security-status
curl.exe -i -H "x-api-key: test-api-key-123" http://localhost:5000/api/security-status
curl.exe -I http://localhost:5000/health
```

Evidence:
- `200 OK` health route
- `401 Unauthorized` without API key
- `200 OK` with API key
- `Content-Security-Policy`
- `Strict-Transport-Security`

## Step 3: Dependency audit

```powershell
npm.cmd audit
npm.cmd outdated
```

## Step 4: Docker hardening

Review:
- `backend/Dockerfile`
- `docker-compose.yml`

Controls:
- non-root user
- minimal Alpine image
- production dependencies only
- no-new-privileges
- cap_drop ALL
- read_only filesystem
- healthcheck

## Step 5: Trivy scan

```powershell
docker build -t week6-secure-api:latest ./backend
trivy image --severity HIGH,CRITICAL week6-secure-api:latest
```

## Step 6: OWASP ZAP baseline

```powershell
docker run --rm -t -v "${PWD}\security-reports:/zap/wrk" ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:5000 -r zap-report.html
```

## Step 7: Nikto scan

```bash
nikto -h http://localhost:5000 -output security-reports/nikto-report.html -Format htm
```

## Step 8: Lynis audit

```bash
sudo lynis audit system --quick | tee security-reports/lynis-report.txt
```

## Step 9: Fill final report

Open:

```text
security-reports/final-security-audit-report.md
```

## Step 10: Record final video

Open:

```text
docs/video-script-week6.md
```
