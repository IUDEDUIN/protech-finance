from app.services.balance_service import get_summary as balance_summary
from app.services.gyp_service import get_summary as gyp_summary
from app.models.schemas import Metrics


def get_metrics() -> Metrics:
    bal = balance_summary()
    gyp = gyp_summary()

    liquidez = (
        round(bal.activo_corriente / bal.pasivo_corriente, 4)
        if bal.pasivo_corriente
        else 0.0
    )
    endeudamiento = (
        round(bal.pasivo_total / bal.activo_total * 100, 2)
        if bal.activo_total
        else 0.0
    )

    return Metrics(
        liquidez_corriente=liquidez,
        nivel_endeudamiento=endeudamiento,
        margen_bruto=gyp.margen_bruto,
        margen_operacional=gyp.margen_operacional,
        margen_neto=gyp.margen_neto,
        activo_total=bal.activo_total,
        pasivo_total=bal.pasivo_total,
        patrimonio_total=bal.patrimonio_total,
        ingresos_netos=gyp.ingresos_operacionales + gyp.devoluciones + gyp.ingresos_no_operacionales,
        utilidad_bruta=gyp.utilidad_bruta,
        utilidad_operacional=gyp.utilidad_operacional,
        utilidad_neta=gyp.utilidad_neta,
        periodo="Enero - Abril 2026",
    )
