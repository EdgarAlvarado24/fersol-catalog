#!/usr/bin/env bash
set -euo pipefail

ACTION="${1:-up}"
COMPOSE_FILE="compose.yml"

# Si estamos dentro de Flatpak, usar flatpak-spawn para ejecutar en el host
HOST=""
if command -v flatpak-spawn &>/dev/null; then
  HOST="flatpak-spawn --host"
fi

# Detectar runtime (podman > docker)
RUNTIME=""
if $HOST command -v podman &>/dev/null; then
  RUNTIME="podman"
elif $HOST command -v docker &>/dev/null; then
  RUNTIME="docker"
fi

if [ -z "$RUNTIME" ]; then
  echo "Error: No se encontró Podman ni Docker en el sistema." >&2
  exit 1
fi

if [ ! -f "$COMPOSE_FILE" ]; then
  echo "Error: No se encuentra $COMPOSE_FILE en el directorio actual." >&2
  exit 1
fi

COMPOSE_CMD="$HOST $RUNTIME compose -f $COMPOSE_FILE"

case "$ACTION" in
  up)
    echo "[$RUNTIME] Levantando contenedores..."
    $COMPOSE_CMD up -d
    echo "  n8n disponible en http://localhost:5678"
    ;;
  down)
    echo "[$RUNTIME] Deteniendo contenedores..."
    $COMPOSE_CMD down
    ;;
  restart)
    $COMPOSE_CMD restart
    ;;
  logs)
    $COMPOSE_CMD logs -f
    ;;
  status)
    $COMPOSE_CMD ps
    ;;
  *)
    echo "Uso: $0 {up|down|restart|logs|status}" >&2
    exit 1
    ;;
esac
