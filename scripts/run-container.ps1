param(
  [Parameter(Position = 0)]
  [ValidateSet("up", "down", "restart", "logs", "status")]
  [string]$Action = "up"
)

$runtime = $null

if (Get-Command podman -ErrorAction SilentlyContinue) {
  $runtime = "podman"
}
elseif (Get-Command docker -ErrorAction SilentlyContinue) {
  $runtime = "docker"
}

if (-not $runtime) {
  Write-Error "No se encontró Podman ni Docker en el sistema."
  Write-Host "Instala Docker Desktop: https://docs.docker.com/desktop/install/windows-install/"
  Write-Host "o Podman: https://podman.io/docs/installation"
  exit 1
}

$composeFile = "compose.yml"

if (-not (Test-Path $composeFile)) {
  Write-Error "No se encuentra $composeFile en el directorio actual."
  exit 1
}

switch ($Action) {
  "up" {
    Write-Host "[$runtime] Levantando contenedores..." -ForegroundColor Cyan
    & $runtime compose -f $composeFile up -d
    if ($LASTEXITCODE -eq 0) {
      Write-Host "  n8n disponible en http://localhost:5678" -ForegroundColor Green
    }
  }
  "down" {
    Write-Host "[$runtime] Deteniendo contenedores..." -ForegroundColor Yellow
    & $runtime compose -f $composeFile down
  }
  "restart" {
    & $runtime compose -f $composeFile restart
  }
  "logs" {
    & $runtime compose -f $composeFile logs -f
  }
  "status" {
    & $runtime compose -f $composeFile ps
  }
}
