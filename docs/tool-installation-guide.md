# Tool Installation Guide

## Node.js

```powershell
node --version
npm --version
```

If PowerShell blocks scripts, use `npm.cmd`.

## Docker Desktop

```powershell
docker --version
docker ps
```

## Trivy

```powershell
trivy --version
```

## OWASP ZAP

Docker method:

```powershell
docker pull ghcr.io/zaproxy/zaproxy:stable
```

## Nikto

Recommended in Kali/WSL:

```bash
sudo apt update
sudo apt install nikto -y
```

## Lynis

```bash
sudo apt update
sudo apt install lynis -y
```

## Burp Suite

Use Community Edition for manual final testing.
