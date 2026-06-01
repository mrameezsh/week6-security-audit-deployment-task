# Week 6 Run Commands

## 1. Start API

```powershell
cd "D:\OneDrive\Desktop\week6-security-audit-deployment-task\backend"
Copy-Item .env.example .env -Force
npm.cmd install
npm.cmd run dev
```

Open a second terminal:

```powershell
cd "D:\OneDrive\Desktop\week6-security-audit-deployment-task\backend"
curl.exe -i http://localhost:5000/health
curl.exe -i http://localhost:5000/api/security-status
curl.exe -i -H "x-api-key: test-api-key-123" http://localhost:5000/api/security-status
curl.exe -I http://localhost:5000/health
```

Expected:
- `/health` gives `200 OK`
- `/api/security-status` without API key gives `401 Unauthorized`
- `/api/security-status` with API key gives `200 OK`
- `curl -I` shows CSP and HSTS headers

## 2. npm audit

```powershell
npm.cmd audit
npm.cmd outdated
```

Save screenshot: `evidence-screenshots/06-npm-audit.png`

## 3. Docker build

```powershell
cd "D:\OneDrive\Desktop\week6-security-audit-deployment-task"
docker build -t week6-secure-api:latest .\backend
```

Save screenshot: `evidence-screenshots/07-docker-build.png`

## 4. Docker run

```powershell
docker run --rm -p 5000:5000 --env-file .\backend\.env week6-secure-api:latest
```

Test in another terminal:

```powershell
curl.exe -i http://localhost:5000/health
```

## 5. Docker Compose hardened run

```powershell
docker compose up --build
```

## 6. Trivy image scan

```powershell
trivy image week6-secure-api:latest
trivy image --severity HIGH,CRITICAL week6-secure-api:latest
trivy image --format table -o security-reports/trivy-image-report.txt week6-secure-api:latest
```

Save screenshot: `evidence-screenshots/08-trivy-scan.png`

## 7. OWASP ZAP baseline scan

Make sure API is running on port 5000.

```powershell
docker run --rm -t -v "${PWD}\security-reports:/zap/wrk" ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:5000 -r zap-report.html
```

Save screenshot: `evidence-screenshots/09-zap-report.png`

## 8. Nikto scan

Run in Kali/WSL/Linux:

```bash
nikto -h http://localhost:5000 -output security-reports/nikto-report.html -Format htm
```

Save screenshot: `evidence-screenshots/10-nikto-report.png`

## 9. Lynis audit

Run in Kali/WSL/Linux:

```bash
sudo lynis audit system --quick | tee security-reports/lynis-report.txt
```

Save screenshot: `evidence-screenshots/11-lynis-report.png`

## 10. Fill reports

Open and update:

```text
security-reports/final-security-audit-report.md
docs/owasp-top-10-compliance-checklist.md
docs/final-penetration-testing-checklist.md
```

## 11. GitHub upload

```powershell
cd "D:\OneDrive\Desktop\week6-security-audit-deployment-task"

if (Test-Path .git) { Remove-Item -Recurse -Force .git }
if (Test-Path .\backend\.git) { Remove-Item -Recurse -Force .\backend\.git }

git init
git add .
git commit -m "Complete Week 6 security audit and deployment hardening"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/week6-security-audit-deployment-task.git
git push -u origin main
```
