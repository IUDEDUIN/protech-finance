from fastapi import APIRouter, UploadFile, File, HTTPException
import tempfile, shutil
from pathlib import Path
from app.models.schemas import BalanceSummary, AccountNode, MovementItem
from app.services import balance_service
from app.services import data_loader

router = APIRouter(prefix="/api/balance", tags=["balance"])


@router.get("/summary", response_model=BalanceSummary)
def summary():
    return balance_service.get_summary()


@router.get("/tree", response_model=list[AccountNode])
def tree():
    return balance_service.get_account_tree()


@router.get("/movements", response_model=list[MovementItem])
def movements(limit: int = 15):
    return balance_service.get_top_movements(limit=limit)


@router.post("/upload")
async def upload(file: UploadFile = File(...)):
    if not file.filename.endswith((".xlsx", ".xls")):
        raise HTTPException(400, "Solo se aceptan archivos Excel (.xlsx)")
    with tempfile.NamedTemporaryFile(delete=False, suffix=".xlsx") as tmp:
        shutil.copyfileobj(file.file, tmp)
        tmp_path = Path(tmp.name)
    try:
        data_loader.reload_balance(tmp_path)
        return {"message": "Balance de Prueba cargado correctamente"}
    except Exception as e:
        raise HTTPException(422, f"Error procesando el archivo: {e}")
    finally:
        tmp_path.unlink(missing_ok=True)
