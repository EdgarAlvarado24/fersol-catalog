Write-Host "=== Fersol Catalog - Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check for Docker
$dockerAvailable = Get-Command docker -ErrorAction SilentlyContinue

if ($dockerAvailable) {
    Write-Host "[1/2] Levantando n8n con Docker..." -ForegroundColor Yellow
    docker compose up -d
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  n8n corriendo en http://localhost:5678" -ForegroundColor Green
    } else {
        Write-Host "  Error al levantar n8n con Docker" -ForegroundColor Red
    }
} else {
    Write-Host "[1/2] n8n via npm (Docker no detectado)..." -ForegroundColor Yellow
    Write-Host "  Instalando dependencias..." -ForegroundColor Gray
    npm install
    Write-Host "  Ejecuta 'npm run n8n' en otra terminal para arrancar n8n" -ForegroundColor Green
}

Write-Host ""
Write-Host "[2/2] Instalando dependencias del frontend..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "  Dependencias instaladas correctamente" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Listo! ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Comandos utiles:"
Write-Host "  npm run dev        - Iniciar frontend (vite)"
Write-Host "  npm run n8n        - Iniciar n8n (sin Docker)"
Write-Host "  npm run n8n:docker - Iniciar n8n (con Docker)"
Write-Host "  npm run build      - Build de produccion"
