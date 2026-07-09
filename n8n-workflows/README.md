# Workflows n8n - Fersol Catalog

## Requisitos

- **Podman** o **Docker** (para el modo contenedor)
- O **Node.js** (para n8n directo via `npm run n8n`)

## Iniciar n8n

### Con contenedor (recomendado)
```powershell
npm run n8n:up
```

### Sin contenedor
```powershell
npm run n8n
```

## Importar workflows en n8n

1. Abrir http://localhost:5678
2. Ir a **Workflows → Add Workflow**
3. Menú **... → Import from File**
4. Seleccionar el JSON deseado

## Exportar workflows

En n8n: **... → Export → Download JSON**

Guardar en este directorio con nombres descriptivos.

## Workflows planificados

| Archivo | Descripción |
|---------|-------------|
| `pm-agent.json` | PM Agent - orquestador de tareas |
| `catalogo.json` | API de productos |
| `cotizador.json` | Sistema de cotizaciones |
| `whatsapp.json` | Integración WhatsApp |
