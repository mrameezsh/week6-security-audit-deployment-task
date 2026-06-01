#!/usr/bin/env bash
set -euo pipefail

echo "Nikto scan"
nikto -h http://localhost:5000 -output security-reports/nikto-report.html -Format htm

echo "Lynis audit"
sudo lynis audit system --quick | tee security-reports/lynis-report.txt
