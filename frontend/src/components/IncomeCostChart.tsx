import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, Cell,
} from 'recharts'
import type { IncomeBreakdownItem } from '../types/financial'
import { copFormat } from '../services/api'
import SectionHeader from './SectionHeader'

interface Props { data: IncomeBreakdownItem[] }

const INCOME_COLOR = '#2d5c2d'
const COST_COLOR   = '#c0392b'
const MARGIN_COLOR = '#a07830'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 min-w-[210px]">
      <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex justify-between items-center gap-4 text-xs mb-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
            <span className="text-gray-500">{p.name}</span>
          </span>
          <span className="font-semibold text-gray-800">{copFormat(p.value, true)}</span>
        </div>
      ))}
    </div>
  )
}

export default function IncomeCostChart({ data }: Props) {
  const chartData = data.map((d) => ({
    name: d.categoria,
    Ingresos: d.ingresos,
    Costos: d.costos,
    Margen: Math.max(d.margen, 0),
  }))

  return (
    <div className="card p-6">
      <SectionHeader
        title="Ingresos vs Costos por Actividad"
        subtitle="Desglose operacional Ene–Abr 2026"
      />
      <ResponsiveContainer width="100%" height={290}>
        <BarChart data={chartData} barCategoryGap="30%" barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: 'Inter', fill: '#6b7280' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => copFormat(v, true)} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={68} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
          <Legend iconType="circle" iconSize={8}
            formatter={(v) => <span className="text-xs text-gray-500 font-medium">{v}</span>} />
          <Bar dataKey="Ingresos" fill={INCOME_COLOR} radius={[6, 6, 0, 0]} />
          <Bar dataKey="Costos"   fill={COST_COLOR}   radius={[6, 6, 0, 0]} />
          <Bar dataKey="Margen"   fill={MARGIN_COLOR}  radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
