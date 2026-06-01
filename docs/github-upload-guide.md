# GitHub Upload Guide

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
