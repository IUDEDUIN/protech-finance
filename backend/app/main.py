from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.routers import balance, gyp, metrics
from app.services.data_loader import get_balance, get_gyp


@asynccontextmanager
async def lifespan(app: FastAPI):
    get_balance()
    get_gyp()
    yield


app = FastAPI(
    title="Protech Finance API",
    description="API financiera para COMERCIALIZADORA PROTECH SAS",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(balance.router)
app.include_router(gyp.router)
app.include_router(metrics.router)


@app.get("/api/health")
def health():
    return {"status": "ok", "company": "COMERCIALIZADORA PROTECH SAS"}
