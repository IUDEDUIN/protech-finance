import type {
  Metrics,
  BalanceSummary,
  MovementItem,
  GypSummary,
  WaterfallItem,
  IncomeBreakdownItem,
  AccountNode,
} from '../types/financial'

const BASE = '/api'

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`)
  return res.json() as Promise<T>
}

export const api = {
  metrics: () => get<Metrics>('/metrics'),
  balanceSummary: () => get<BalanceSummary>('/balance/summary'),
  balanceTree: () => get<AccountNode[]>('/balance/tree'),
  balanceMovements: (limit = 15) => get<MovementItem[]>(`/balance/movements?limit=${limit}`),
  gypSummary: () => get<GypSummary>('/gyp/summary'),
  gypWaterfall: () => get<WaterfallItem[]>('/gyp/waterfall'),
  gypIncomeBreakdown: () => get<IncomeBreakdownItem[]>('/gyp/income-breakdown'),

  uploadBalance: async (file: File) => {
    const form = new FormData()
    form.append('file', file)
    const res = await fetch(`${BASE}/balance/upload`, { method: 'POST', body: form })
    if (!res.ok) throw new Error(`Upload error ${res.status}`)
    return res.json()
  },

  uploadGyp: async (file: File) => {
    const form = new FormData()
    form.append('file', file)
    const res = await fetch(`${BASE}/gyp/upload`, { method: 'POST', body: form })
    if (!res.ok) throw new Error(`Upload error ${res.status}`)
    return res.json()
  },
}

export function copFormat(value: number, compact = false): string {
  if (compact) {
    const abs = Math.abs(value)
    const sign = value < 0 ? '-' : ''
    if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`
    if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`
    if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(0)}K`
    return `${sign}$${abs.toFixed(0)}`
  }
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}
