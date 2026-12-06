# Sets up (first run only) and starts the ROADGUARD AI backend on http://localhost:8000
# Usage:  powershell -ExecutionPolicy Bypass -File scripts\run_backend.ps1
$ErrorActionPreference = 'Stop'
$backend = Join-Path $PSScriptRoot '..\backend' | Resolve-Path
Set-Location $backend

$py = Join-Path $backend '.venv\Scripts\python.exe'
if (-not (Test-Path $py)) {
    Write-Host 'Creating virtual environment in backend\.venv ...'
    python -m venv .venv
    & $py -m pip install --upgrade pip
    Write-Host 'Installing CPU PyTorch (large download, first run only) ...'
    & $py -m pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
    & $py -m pip install -r requirements.txt
}

Write-Host 'Starting backend on http://localhost:8000 (Ctrl+C to stop)'
& $py -m uvicorn app.main:app --host 127.0.0.1 --port 8000
