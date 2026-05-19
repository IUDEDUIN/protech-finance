from fastapi import APIRouter
from app.models.schemas import Metrics
from app.services import metrics_service

router = APIRouter(prefix="/api/metrics", tags=["metrics"])


@router.get("", response_model=Metrics)
def metrics():
    return metrics_service.get_metrics()
