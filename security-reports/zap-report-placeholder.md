# OWASP ZAP Report Placeholder

Generate the real report with:

```powershell
docker run --rm -t -v "${PWD}\security-reports:/zap/wrk" ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:5000 -r zap-report.html
```
