# Docker Security Best Practices Applied

## Dockerfile controls

- Uses `node:20-alpine`
- Installs production dependencies only
- Runs as non-root `appuser`
- Includes healthcheck
- Does not copy `.env`
- Uses `.dockerignore`

## Docker Compose controls

- `read_only: true`
- `tmpfs` for temporary writable paths
- `cap_drop: ALL`
- `security_opt: no-new-privileges:true`
- explicit port mapping
- healthcheck enabled

## Scan command

```powershell
docker build -t week6-secure-api:latest ./backend
trivy image --severity HIGH,CRITICAL week6-secure-api:latest
```
