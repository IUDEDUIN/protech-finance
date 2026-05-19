import { useEffect, useState, useCallback } from 'react'
import { api, copFormat } from './services/api'
import type {
  Metrics, BalanceSummary, MovementItem,
  WaterfallItem, IncomeBreakdownItem, AccountNode,
} from './types/financial'

import Sidebar from './components/Sidebar'
import KPICard from './components/KPICard'
import BalancePieChart from './components/BalancePieChart'
import IncomeCostChart from './components/IncomeCostChart'
import WaterfallChart from './components/WaterfallChart'
import MovementsChart from './components/MovementsChart'
import AccountTreeView from './components/AccountTreeView'
import FileUploadPanel from './components/FileUploadPanel'

type Tab = 'dashboard' | 'balance' | 'gyp' | 'cuentas'

// ── Icons ────────────────────────────────────────────────────────────────────
const MoneyIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)
const TrendUpIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
)
const TargetIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" strokeWidth={1.8} />
    <circle cx="12" cy="12" r="6" strokeWidth={1.8} />
    <circle cx="12" cy="12" r="2" strokeWidth={1.8} />
  </svg>
)
const DropIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 5.477 10 10-4.477 10-10 10zm0 0V2m0 20c2.21 0 4-4.477 4-10S14.21 2 12 2" />
  </svg>
)
const BankIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
  </svg>
)
const BuildingIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
)
const ChartBarIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
)
const GearIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

// ── Helpers ──────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="w-10 h-10 border-4 border-protech-light border-t-protech rounded-full animate-spin" />
      <p className="text-sm text-gray-400">Cargando datos financieros…</p>
    </div>
  )
}

function ErrorBanner({ msg }: { msg: string }) {
  return (
    <div className="card p-6 border-red-200 bg-red-50 flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0 text-red-500">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-bold text-red-700 mb-1">Error de conexión</p>
        <p className="text-xs text-red-600 leading-relaxed">{msg}</p>
      </div>
    </div>
  )
}

// ── Topbar ────────────────────────────────────────────────────────────────────
const TAB_LABELS: Record<Tab, string> = {
  dashboard: 'Resumen Ejecutivo',
  balance: 'Balance General',
  gyp: 'Estado de Ganancias y Pérdidas',
  cuentas: 'Plan de Cuentas',
}

function Topbar({ tab, periodo }: { tab: Tab; periodo: string }) {
  const now = new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' })
  return (
    <header className="bg-white border-b border-gray-100 px-7 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-protech-gold">
          COMERCIALIZADORA PROTECH SAS · NIT 900050220-2
        </p>
        <h1 className="text-lg font-bold text-gray-900 mt-0.5 tracking-tight">{TAB_LABELS[tab]}</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-xs text-gray-400">Período</p>
          <p className="text-xs font-semibold text-gray-700">{periodo}</p>
        </div>
        <div className="w-px h-8 bg-gray-100" />
        <div className="text-right">
          <p className="text-xs text-gray-400">Actualizado</p>
          <p className="text-xs font-semibold text-gray-700">{now}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-protech flex items-center justify-center">
          <span className="text-white text-xs font-bold">P</span>
        </div>
      </div>
    </header>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [metrics, setMetrics]               = useState<Metrics | null>(null)
  const [balanceSummary, setBalanceSummary] = useState<BalanceSummary | null>(null)
  const [movements, setMovements]           = useState<MovementItem[]>([])
  const [waterfall, setWaterfall]           = useState<WaterfallItem[]>([])
  const [incomeBreakdown, setIncome]        = useState<IncomeBreakdownItem[]>([])
  const [accountTree, setTree]              = useState<AccountNode[]>([])

  const loadAll = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const [m, bs, mv, wf, ib, at] = await Promise.all([
        api.metrics(), api.balanceSummary(), api.balanceMovements(15),
        api.gypWaterfall(), api.gypIncomeBreakdown(), api.balanceTree(),
      ])
      setMetrics(m); setBalanceSummary(bs); setMovements(mv)
      setWaterfall(wf); setIncome(ib); setTree(at)
    } catch (e: any) {
      setError(`No se pudo conectar con el backend. Asegúrese de que FastAPI esté corriendo en http://localhost:8000. Detalle: ${e.message}`)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadAll() }, [loadAll])

  const periodo = metrics?.periodo ?? 'Cargando…'

  return (
    <div className="flex min-h-screen bg-[#f4f6f9]">
      <Sidebar active={tab} onChange={setTab} periodo={periodo} />

      <div className="flex-1 ml-[260px] flex flex-col min-h-screen">
        <Topbar tab={tab} periodo={periodo} />

        <main className="flex-1 px-7 py-6">
          {loading && <Spinner />}
          {error && <ErrorBanner msg={error} />}

          {!loading && !error && metrics && balanceSummary && (
            <>
              {/* ── DASHBOARD ─────────────────────────────────────────────── */}
              {tab === 'dashboard' && (
                <div className="space-y-6">
                  <FileUploadPanel onReloaded={loadAll} />

                  {/* KPI row 1 — Income/Results */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
                      Estado de Resultados · {periodo}
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <KPICard
                        variant="success"
                        title="Ingresos Netos"
                        value={copFormat(metrics.ingresos_netos, true)}
                        detail="Operacionales + No Operacionales"
                        trend="up"
                        icon={<MoneyIcon />}
                      />
                      <KPICard
                        variant="default"
                        title="Utilidad Bruta"
                        value={copFormat(metrics.utilidad_bruta, true)}
                        detail={`Margen bruto: ${metrics.margen_bruto.toFixed(2)}%`}
                        trend="up"
                        icon={<TrendUpIcon />}
                      />
                      <KPICard
                        variant="purple"
                        title="Utilidad Operacional"
                        value={copFormat(metrics.utilidad_operacional, true)}
                        detail={`Margen operacional: ${metrics.margen_operacional.toFixed(2)}%`}
                        trend="up"
                        icon={<GearIcon />}
                      />
                      <KPICard
                        variant="gold"
                        title="Utilidad Neta"
                        value={copFormat(metrics.utilidad_neta, true)}
                        detail={`Margen neto: ${metrics.margen_neto.toFixed(2)}%`}
                        trend="up"
                        icon={<TargetIcon />}
                      />
                    </div>
                  </div>

                  {/* KPI row 2 — Financial Ratios */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
                      Indicadores Financieros · Balance General
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <KPICard
                        variant={metrics.liquidez_corriente >= 1.5 ? 'success' : 'danger'}
                        title="Liquidez Corriente"
                        value={`${metrics.liquidez_corriente.toFixed(2)}x`}
                        detail="Activo Cte / Pasivo Cte"
                        subtitle="Ref. mínima: 1.0x"
                        trend={metrics.liquidez_corriente >= 1.5 ? 'up' : 'down'}
                        icon={<DropIcon />}
                      />
                      <KPICard
                        variant={metrics.nivel_endeudamiento <= 60 ? 'warning' : 'danger'}
                        title="Endeudamiento"
                        value={`${metrics.nivel_endeudamiento.toFixed(1)}%`}
                        detail="Pasivo Total / Activo Total"
                        subtitle="Ref. máx. recomendada: 60%"
                        trend={metrics.nivel_endeudamiento <= 60 ? 'neutral' : 'down'}
                        icon={<BankIcon />}
                      />
                      <KPICard
                        variant="default"
                        title="Activo Total"
                        value={copFormat(metrics.activo_total, true)}
                        detail={`Cte: ${copFormat(balanceSummary.activo_corriente, true)}`}
                        icon={<BuildingIcon />}
                      />
                      <KPICard
                        variant="default"
                        title="Patrimonio"
                        value={copFormat(metrics.patrimonio_total, true)}
                        detail={`Pasivo: ${copFormat(metrics.pasivo_total, true)}`}
                        icon={<ChartBarIcon />}
                      />
                    </div>
                  </div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <BalancePieChart data={balanceSummary} />
                    <IncomeCostChart data={incomeBreakdown} />
                  </div>

                  <WaterfallChart data={waterfall} />
                </div>
              )}

              {/* ── BALANCE ───────────────────────────────────────────────── */}
              {tab === 'balance' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <KPICard variant="success" title="Activo Total"
                      value={copFormat(metrics.activo_total, true)}
                      detail={`Corriente: ${copFormat(balanceSummary.activo_corriente, true)}`}
                      icon={<BuildingIcon />} />
                    <KPICard variant="danger" title="Pasivo Total"
                      value={copFormat(metrics.pasivo_total, true)}
                      detail={`Cte: ${copFormat(balanceSummary.pasivo_corriente, true)}`}
                      icon={<BankIcon />} />
                    <KPICard variant={metrics.liquidez_corriente >= 1.5 ? 'success' : 'warning'}
                      title="Liquidez Corriente"
                      value={`${metrics.liquidez_corriente.toFixed(2)}x`}
                      detail="Activo Cte ÷ Pasivo Cte"
                      trend={metrics.liquidez_corriente >= 1.5 ? 'up' : 'down'}
                      icon={<DropIcon />} />
                  </div>
                  <BalancePieChart data={balanceSummary} />
                  <MovementsChart data={movements} />
                </div>
              )}

              {/* ── G&P ───────────────────────────────────────────────────── */}
              {tab === 'gyp' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <KPICard variant="success" title="Ingresos Netos"
                      value={copFormat(metrics.ingresos_netos, true)} icon={<MoneyIcon />} />
                    <KPICard variant="default" title="Costo de Ventas"
                      value={copFormat(metrics.ingresos_netos - metrics.utilidad_bruta, true)}
                      detail={`${(100 - metrics.margen_bruto).toFixed(1)}% de ingresos`}
                      icon={<GearIcon />} />
                    <KPICard variant="gold" title="Margen Bruto"
                      value={`${metrics.margen_bruto.toFixed(2)}%`}
                      trend="up" icon={<ChartBarIcon />} />
                    <KPICard variant="purple" title="Margen Neto"
                      value={`${metrics.margen_neto.toFixed(2)}%`}
                      trend="up" icon={<TargetIcon />} />
                  </div>
                  <IncomeCostChart data={incomeBreakdown} />
                  <WaterfallChart data={waterfall} />
                </div>
              )}

              {/* ── CUENTAS ───────────────────────────────────────────────── */}
              {tab === 'cuentas' && (
                <AccountTreeView data={accountTree} />
              )}
            </>
          )}
        </main>

        <footer className="border-t border-gray-100 bg-white px-7 py-3 flex items-center justify-between">
          <p className="text-[10px] text-gray-400">
            COMERCIALIZADORA PROTECH SAS · NIT 900050220-2 · Normas Locales PCGA Colombia
          </p>
          <p className="text-[10px] text-gray-300">Protech Finance v1.0 · Datos al 30/04/2026</p>
        </footer>
      </div>
    </div>
  )
}
