# Exposes the local backend (port 8000) at a public https://*.trycloudflare.com address
# so the GitHub Pages site can reach it. Start scripts\run_backend.ps1 first.
# Usage:  powershell -ExecutionPolicy Bypass -File scripts\start_tunnel.ps1
$ErrorActionPreference = 'Stop'
if (-not (Get-Command cloudflared -ErrorAction SilentlyContinue)) {
    Write-Host 'cloudflared not found. Install it with:  winget install --id Cloudflare.cloudflared'
    Write-Host 'then open a new terminal and run this script again.'
    exit 1
}
Write-Host 'Copy the https://....trycloudflare.com address printed below into the repo variable'
Write-Host 'ROADGUARD_API_URL (Settings > Secrets and variables > Actions > Variables), then re-run the'
Write-Host 'Pages workflow. The address changes every time this tunnel restarts.'
cloudflared tunnel --url http://localhost:8000
