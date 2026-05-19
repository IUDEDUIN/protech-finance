import {
  ComposedChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts'
import type { WaterfallItem } from '../types/financial'
import { copFormat } from '../services/api'
import SectionHeader from './SectionHeader'

interface Props { data: WaterfallItem[] }

interface Row {
  name: string
  invisible: number
  bar: number
  is_total: boolean
  is_positive: boolean
  raw: number
}

function buildRows(items: WaterfallItem[]): Row[] {
  const rows: Row[] = []
  let base = 0
  for (const item of items) {
    if (item.is_total) {
      rows.push({ name: item.name, invisible: 0, bar: item.value, is_total: true, is_positive: item.value >= 0, raw: item.value })
      base = item.value
    } else {
      const start = item.value >= 0 ? base : base + item.value
      rows.push({ name: item.name, invisible: start, bar: Math.abs(item.value), is_total: false, is_positive: item.value >= 0, raw: item.value })
      base += item.value
    }
  }
  return rows
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  const row: Row = payload[0]?.payload
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 min-w-[200px]">
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{label}</p>
      <p className={`text-base font-bold ${row.raw >= 0 ? 'text-protech' : 'text-red-600'}`}>
        {copFormat(row.raw)}
      </p>
      {row.is_total && (
        <p className="text-[10px] text-protech-gold mt-1 font-semibold uppercase tracking-wide">Total acumulado</p>
      )}
    </div>
  )
}

export default function WaterfallChart({ data }: Props) {
  const rows = buildRows(data)

  return (
    <div className="card p-6">
      <SectionHeader
        title="Estado de Resultados — Cascada"
        subtitle="Trayectoria de utilidad · Ene–Abr 2026 · COMERCIALIZADORA PROTECH SAS"
      />
      <ResponsiveContainer width="100%" height={340}>
        <ComposedChart data={rows} barCategoryGap="18%" margin={{ top: 8, right: 8, bottom: 8, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: 'Inter', fill: '#9ca3af' }}
            angle={-18} textAnchor="end" height={52} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => copFormat(v, true)} tick={{ fontSize: 10, fill: '#9ca3af' }}
            axisLine={false} tickLine={false} width={72} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
          <ReferenceLine y={0} stroke="#d1d5db" strokeWidth={1} />
          <Bar dataKey="invisible" stackId="a" fill="transparent" />
          <Bar dataKey="bar" stackId="a" radius={[4, 4, 0, 0]}>
            {rows.map((row, i) => (
              <Cell
                key={i}
                fill={row.is_total ? '#2d5c2d' : row.is_positive ? '#10b981' : '#ef4444'}
                opacity={row.is_total ? 1 : 0.88}
              />
            ))}
          </Bar>
        </ComposedChart>
      </ResponsiveContainer>

      <div className="flex gap-5 mt-3 justify-center">
        {[
          { color: 'bg-emerald-500', label: 'Incremento' },
          { color: 'bg-red-500',     label: 'Reducción' },
          { color: 'bg-protech',     label: 'Total acumulado' },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className={`w-3 h-3 rounded ${color}`} />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
