from fastapi import APIRouter, UploadFile, File, HTTPException
import tempfile, shutil
from pathlib import Path
from app.models.schemas import GypSummary, WaterfallItem
from app.services import gyp_service
from app.services import data_loader

router = APIRouter(prefix="/api/gyp", tags=["gyp"])


@router.get("/summary", response_model=GypSummary)
def summary():
    return gyp_service.get_summary()


@router.get("/waterfall", response_model=list[WaterfallItem])
def waterfall():
    return gyp_service.get_waterfall()


@router.get("/income-breakdown")
def income_breakdown():
    return gyp_service.get_income_breakdown()


@router.post("/upload")
async def upload(file: UploadFile = File(...)):
    if not file.filename.endswith((".xlsx", ".xls")):
        raise HTTPException(400, "Solo se aceptan archivos Excel (.xlsx)")
    with tempfile.NamedTemporaryFile(delete=False, suffix=".xlsx") as tmp:
        shutil.copyfileobj(file.file, tmp)
        tmp_path = Path(tmp.name)
    try:
        data_loader.reload_gyp(tmp_path)
        return {"message": "Estado G&P cargado correctamente"}
    except Exception as e:
        raise HTTPException(422, f"Error procesando el archivo: {e}")
    finally:
        tmp_path.unlink(missing_ok=True)
