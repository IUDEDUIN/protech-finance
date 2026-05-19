import pandas as pd
from app.services.data_loader import get_gyp
from app.models.schemas import GypSummary, WaterfallItem


def _sum(df: pd.DataFrame, mask: pd.Series) -> float:
    return float(df.loc[mask, "Expr1014"].sum())


def get_summary() -> GypSummary:
    df = get_gyp()

    ing_op = _sum(df, (df["Texto120"] == 4) & (df["Texto122"] == 41) & (df["Texto123"] != 4175))
    ing_agro = _sum(df, (df["Texto120"] == 4) & (df["Texto123"] == 4135))
    ing_transp = _sum(df, (df["Texto120"] == 4) & (df["Texto123"] == 4145))
    devoluciones = _sum(df, (df["Texto120"] == 4) & (df["Texto123"] == 4175))
    ing_no_op = _sum(df, (df["Texto120"] == 4) & (df["Texto122"] == 42))

    ingresos_netos = ing_op + devoluciones + ing_no_op

    costo_ventas = abs(_sum(df, df["Texto120"] == 6))
    costo_ventas_agro = abs(_sum(df, (df["Texto120"] == 6) & (df["Texto123"] == 6135)))
    costo_ventas_transp = abs(_sum(df, (df["Texto120"] == 6) & (df["Texto123"] == 6145)))
    costo_produccion = abs(_sum(df, df["Texto120"] == 7))

    gastos_admin = abs(_sum(df, (df["Texto120"] == 5) & (df["Texto122"] == 51)))
    gastos_ventas = abs(_sum(df, (df["Texto120"] == 5) & (df["Texto122"] == 52)))
    gastos_no_op = abs(_sum(df, (df["Texto120"] == 5) & (df["Texto122"].isin([53, 54]))))

    utilidad_bruta = ingresos_netos - costo_ventas
    utilidad_operacional = utilidad_bruta - gastos_admin - gastos_ventas
    utilidad_neta = utilidad_operacional - gastos_no_op - costo_produccion

    def pct(num: float, den: float) -> float:
        return round(num / den * 100, 2) if den else 0.0

    return GypSummary(
        ingresos_operacionales=ing_op,
        ingresos_agropecuarios=ing_agro,
        ingresos_transporte=ing_transp,
        ingresos_no_operacionales=ing_no_op,
        devoluciones=devoluciones,
        costo_ventas=costo_ventas,
        costo_ventas_agropecuario=costo_ventas_agro,
        costo_ventas_transporte=costo_ventas_transp,
        costo_produccion=costo_produccion,
        gastos_admin=gastos_admin,
        gastos_ventas=gastos_ventas,
        gastos_no_operacionales=gastos_no_op,
        utilidad_bruta=utilidad_bruta,
        utilidad_operacional=utilidad_operacional,
        utilidad_neta=utilidad_neta,
        margen_bruto=pct(utilidad_bruta, ingresos_netos),
        margen_operacional=pct(utilidad_operacional, ingresos_netos),
        margen_neto=pct(utilidad_neta, ingresos_netos),
    )


def get_waterfall() -> list[WaterfallItem]:
    g = get_summary()

    steps = [
        ("Ing. Agropecuario", g.ingresos_agropecuarios, False),
        ("Ing. Transporte", g.ingresos_transporte, False),
        ("Devoluciones", g.devoluciones, False),
        ("INGRESOS NETOS", g.ingresos_operacionales + g.devoluciones + g.ingresos_no_operacionales, True),
        ("Costo de Ventas", -g.costo_ventas, False),
        ("UTILIDAD BRUTA", g.utilidad_bruta, True),
        ("Gastos Adm.", -g.gastos_admin, False),
        ("Gastos Ventas", -g.gastos_ventas, False),
        ("UTILIDAD OPER.", g.utilidad_operacional, True),
        ("Gastos No Op.", -g.gastos_no_operacionales, False),
        ("Costo Producción", -g.costo_produccion, False),
        ("UTILIDAD NETA", g.utilidad_neta, True),
    ]

    result = []
    running = 0.0
    for name, value, is_total in steps:
        if is_total:
            result.append(WaterfallItem(name=name, value=value, cumulative=value, is_total=True, is_positive=value >= 0))
            running = value
        else:
            running += value
            result.append(WaterfallItem(name=name, value=value, cumulative=running, is_total=False, is_positive=value >= 0))

    return result


def get_income_breakdown() -> list[dict]:
    g = get_summary()
    return [
        {
            "categoria": "Agropecuario",
            "ingresos": g.ingresos_agropecuarios,
            "costos": g.costo_ventas_agropecuario,
            "margen": g.ingresos_agropecuarios - g.costo_ventas_agropecuario,
        },
        {
            "categoria": "Transporte",
            "ingresos": g.ingresos_transporte,
            "costos": g.costo_ventas_transporte,
            "margen": g.ingresos_transporte - g.costo_ventas_transporte,
        },
        {
            "categoria": "No Operacional",
            "ingresos": g.ingresos_no_operacionales,
            "costos": g.gastos_no_operacionales,
            "margen": g.ingresos_no_operacionales - g.gastos_no_operacionales,
        },
    ]
