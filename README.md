# Protech Finance — COMERCIALIZADORA PROTECH SAS

Dashboard financiero interactivo para análisis del Balance de Prueba y Estado G&P.

## Estructura del proyecto

```
protech-finance/
├── backend/                     # FastAPI + Pandas
│   ├── app/
│   │   ├── main.py              # App FastAPI + CORS + startup
│   │   ├── config.py            # Rutas de archivos Excel y constantes
│   │   ├── models/schemas.py    # Modelos Pydantic
│   │   ├── services/
│   │   │   ├── data_loader.py   # Carga/caché de Excel con Pandas
│   │   │   ├── balance_service.py
│   │   │   ├── gyp_service.py
│   │   │   └── metrics_service.py
│   │   └── routers/
│   │       ├── balance.py       # GET /api/balance/*
│   │       ├── gyp.py           # GET /api/gyp/*
│   │       └── metrics.py       # GET /api/metrics
│   └── requirements.txt
│
├── frontend/                    # React + Vite + Tailwind + Recharts
│   └── src/
│       ├── types/financial.ts   # Tipos TypeScript
│       ├── services/api.ts      # Capa de fetch al backend
│       └── components/
│           ├── KPICard.tsx
│           ├── BalancePieChart.tsx
│           ├── IncomeCostChart.tsx
│           ├── WaterfallChart.tsx
│           ├── MovementsChart.tsx
│           ├── AccountTreeView.tsx
│           └── FileUploadPanel.tsx
│
├── start-backend.bat
└── start-frontend.bat
```

## Iniciar la aplicación

**Paso 1 — Backend** (abrir una terminal / doble clic en `start-backend.bat`):
```bash
cd backend
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

**Paso 2 — Frontend** (abrir otra terminal / doble clic en `start-frontend.bat`):
```bash
cd frontend
npm run dev
```

**Paso 3 — Abrir** http://localhost:5173

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/metrics` | KPIs financieros calculados |
| GET | `/api/balance/summary` | Totales Activo/Pasivo/Patrimonio |
| GET | `/api/balance/tree` | Árbol jerárquico del plan de cuentas |
| GET | `/api/balance/movements?limit=15` | Top movimientos Débito/Crédito |
| GET | `/api/gyp/summary` | Resumen Estado G&P |
| GET | `/api/gyp/waterfall` | Datos para gráfico cascada |
| GET | `/api/gyp/income-breakdown` | Desglose Agropecuario vs Transporte |
| POST | `/api/balance/upload` | Cargar nuevo Balance de Prueba .xlsx |
| POST | `/api/gyp/upload` | Cargar nuevo Estado G&P .xlsx |

## Indicadores calculados (Ene–Abr 2026)

| Indicador | Valor |
|-----------|-------|
| Ingresos Netos | $4,603,892,208 COP |
| Utilidad Bruta | $2,736,904,307 COP |
| Utilidad Neta | $1,447,611,736 COP |
| Margen Bruto | 59.45% |
| Margen Neto | 31.44% |
| Liquidez Corriente | 2.32x |
| Endeudamiento | 42.59% |

## Actualizar archivos Excel

Desde el dashboard (sección "Cargar nuevos archivos") puede subir nuevas versiones de los archivos sin reiniciar el servidor.

O bien, actualice las rutas en `backend/app/config.py`:
```python
BALANCE_FILE = Path(r"ruta\al\nuevo\BALANCE.xlsx")
GYP_FILE     = Path(r"ruta\al\nuevo\GYP.xlsx")
```
