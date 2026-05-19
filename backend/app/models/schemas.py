from __future__ import annotations
from pydantic import BaseModel
from typing import Optional


class AccountNode(BaseModel):
    code: str
    label: str
    saldo_inicial: float
    debitos: float
    creditos: float
    saldo_final: float
    children: list[AccountNode] = []


class BalanceSummaryItem(BaseModel):
    nivel1: str
    nivel2: str
    saldo_final: float
    debitos: float
    creditos: float


class BalanceSummary(BaseModel):
    activo_total: float
    pasivo_total: float
    patrimonio_total: float
    activo_corriente: float
    activo_no_corriente: float
    pasivo_corriente: float
    items: list[BalanceSummaryItem]


class MovementItem(BaseModel):
    cuenta: str
    nivel2: str
    debitos: float
    creditos: float
    saldo_final: float


class GypSummary(BaseModel):
    ingresos_operacionales: float
    ingresos_agropecuarios: float
    ingresos_transporte: float
    ingresos_no_operacionales: float
    devoluciones: float
    costo_ventas: float
    costo_ventas_agropecuario: float
    costo_ventas_transporte: float
    costo_produccion: float
    gastos_admin: float
    gastos_ventas: float
    gastos_no_operacionales: float
    utilidad_bruta: float
    utilidad_operacional: float
    utilidad_neta: float
    margen_bruto: float
    margen_operacional: float
    margen_neto: float


class WaterfallItem(BaseModel):
    name: str
    value: float
    cumulative: float
    is_total: bool = False
    is_positive: bool = True


class Metrics(BaseModel):
    liquidez_corriente: float
    nivel_endeudamiento: float
    margen_bruto: float
    margen_operacional: float
    margen_neto: float
    activo_total: float
    pasivo_total: float
    patrimonio_total: float
    ingresos_netos: float
    utilidad_bruta: float
    utilidad_operacional: float
    utilidad_neta: float
    periodo: str
