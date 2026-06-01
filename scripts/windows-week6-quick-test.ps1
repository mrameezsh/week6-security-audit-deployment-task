Set-Location ".\backend"

Write-Host "Installing dependencies..."
npm.cmd install

Write-Host "Start app manually with:"
Write-Host "npm.cmd run dev"

Write-Host "Manual tests:"
Write-Host "curl.exe -i http://localhost:5000/health"
Write-Host "curl.exe -i -H `"x-api-key: test-api-key-123`" http://localhost:5000/api/security-status"
Write-Host "curl.exe -I http://localhost:5000/health"
