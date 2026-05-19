export interface Metrics {
  liquidez_corriente: number
  nivel_endeudamiento: number
  margen_bruto: number
  margen_operacional: number
  margen_neto: number
  activo_total: number
  pasivo_total: number
  patrimonio_total: number
  ingresos_netos: number
  utilidad_bruta: number
  utilidad_operacional: number
  utilidad_neta: number
  periodo: string
}

export interface BalanceSummaryItem {
  nivel1: string
  nivel2: string
  saldo_final: number
  debitos: number
  creditos: number
}

export interface BalanceSummary {
  activo_total: number
  pasivo_total: number
  patrimonio_total: number
  activo_corriente: number
  activo_no_corriente: number
  pasivo_corriente: number
  items: BalanceSummaryItem[]
}

export interface MovementItem {
  cuenta: string
  nivel2: string
  debitos: number
  creditos: number
  saldo_final: number
}

export interface GypSummary {
  ingresos_operacionales: number
  ingresos_agropecuarios: number
  ingresos_transporte: number
  ingresos_no_operacionales: number
  devoluciones: number
  costo_ventas: number
  costo_ventas_agropecuario: number
  costo_ventas_transporte: number
  costo_produccion: number
  gastos_admin: number
  gastos_ventas: number
  gastos_no_operacionales: number
  utilidad_bruta: number
  utilidad_operacional: number
  utilidad_neta: number
  margen_bruto: number
  margen_operacional: number
  margen_neto: number
}

export interface WaterfallItem {
  name: string
  value: number
  cumulative: number
  is_total: boolean
  is_positive: boolean
}

export interface IncomeBreakdownItem {
  categoria: string
  ingresos: number
  costos: number
  margen: number
}

export interface AccountNode {
  code: string
  label: string
  saldo_inicial: number
  debitos: number
  creditos: number
  saldo_final: number
  children: AccountNode[]
}
