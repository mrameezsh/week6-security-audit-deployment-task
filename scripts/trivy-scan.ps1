docker build -t week6-secure-api:latest .\backend
trivy image --severity HIGH,CRITICAL week6-secure-api:latest
trivy image --format table -o security-reports/trivy-image-report.txt week6-secure-api:latest
