param(
  [switch]$Dev
)

Write-Host "=== Fersol Catalog - Setup ===" -ForegroundColor Cyan
Write-Host ""

# Detectar runtime de contenedores
$runtime = if (Get-Command podman -ErrorAction SilentlyContinue) {
  "podman"
} elseif (Get-Command docker -ErrorAction SilentlyContinue) {
  "docker"
} else { $null }

if ($runtime) {
  Write-Host "[1/3] Runtime detectado: $runtime" -ForegroundColor Green
  Write-Host "[2/3] Instalando dependencias del frontend..." -ForegroundColor Yellow
  npm install

  Write-Host "[3/3] Iniciando contenedores..." -ForegroundColor Yellow
  & $runtime compose -f compose.yml up -d

  if ($Dev) {
    Write-Host "  Iniciando frontend de desarrollo..." -ForegroundColor Cyan
    npm run dev
  } else {
    Write-Host "  n8n disponible en: http://localhost:5678" -ForegroundColor Green
  }
} else {
  Write-Host "[1/3] No se detectó Podman ni Docker." -ForegroundColor Yellow
  Write-Host "  Usando n8n via npm como alternativa." -ForegroundColor Yellow
  Write-Host ""
  Write-Host "[2/3] Instalando dependencias..." -ForegroundColor Yellow
  npm install

  Write-Host "[3/3] Iniciando n8n (npm)..." -ForegroundColor Yellow
  Write-Host "  Ejecuta 'npm run n8n' en otra terminal para arrancar n8n" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Listo! ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Comandos utiles:"
Write-Host "  npm run dev          - Iniciar frontend (vite)"
Write-Host "  npm run n8n          - Iniciar n8n directo (sin contenedor)"
Write-Host "  npm run n8n:up       - Iniciar contenedor n8n (podman/docker)"
Write-Host "  npm run n8n:down     - Detener contenedor n8n"
Write-Host "  npm run build        - Build de produccion"
Write-Host ""
Write-Host "  .\setup.ps1 -Dev    - Setup + frontend en un solo comando"
