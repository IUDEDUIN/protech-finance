import os
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager

from app.routers import balance, gyp, metrics
from app.services.data_loader import get_balance, get_gyp

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    # Vercel preview & production URLs — se amplían con FRONTEND_URL env var
    os.getenv("FRONTEND_URL", ""),
]


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Intento cargar archivos locales; si no existen, continúa sin crash
    try:
        get_balance()
        get_gyp()
    except FileNotFoundError:
        pass
    yield


app = FastAPI(
    title="Protech Finance API",
    description="API financiera para COMERCIALIZADORA PROTECH SAS",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o for o in ALLOWED_ORIGINS if o],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(balance.router)
app.include_router(gyp.router)
app.include_router(metrics.router)


@app.exception_handler(FileNotFoundError)
async def file_not_found_handler(request: Request, exc: FileNotFoundError):
    return JSONResponse(
        status_code=422,
        content={"detail": str(exc)},
    )


@app.get("/api/health")
def health():
    from app.services import data_loader
    return {
        "status": "ok",
        "company": "COMERCIALIZADORA PROTECH SAS",
        "balance_loaded": data_loader._balance_df is not None,
        "gyp_loaded": data_loader._gyp_df is not None,
    }
