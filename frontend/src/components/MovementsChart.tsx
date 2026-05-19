import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts'
import type { MovementItem } from '../types/financial'
import { copFormat } from '../services/api'
import SectionHeader from './SectionHeader'

interface Props { data: MovementItem[] }

function shorten(s: string, max = 24) {
  return s.length > max ? s.slice(0, max) + '…' : s
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  const full = payload[0]?.payload?.fullName ?? label
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 min-w-[220px]">
      <p className="text-xs font-bold text-gray-600 mb-2 leading-snug">{full}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex justify-between text-xs gap-6 mb-1">
          <span className="flex items-center gap-1.5 text-gray-500">
            <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
            {p.name}
          </span>
          <span className="font-semibold text-gray-800">{copFormat(p.value, true)}</span>
        </div>
      ))}
    </div>
  )
}

export default function MovementsChart({ data }: Props) {
  const chartData = data.map((d) => ({
    name: shorten(d.cuenta),
    Débitos: d.debitos,
    Créditos: d.creditos,
    fullName: d.cuenta,
  }))

  return (
    <div className="card p-6">
      <SectionHeader
        title="Movimientos Principales"
        subtitle="Top 15 terceros por volumen de débito — Balance de Prueba"
      />
      <ResponsiveContainer width="100%" height={420}>
        <BarChart data={chartData} layout="vertical" barCategoryGap="22%" barGap={2}
          margin={{ top: 0, right: 12, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
          <XAxis type="number" tickFormatter={(v) => copFormat(v, true)}
            tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={170}
            tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
          <Legend iconType="circle" iconSize={8}
            formatter={(v) => <span className="text-xs text-gray-500 font-medium">{v}</span>} />
          <Bar dataKey="Débitos"  fill="#2d5c2d" radius={[0, 5, 5, 0]} />
          <Bar dataKey="Créditos" fill="#a07830" radius={[0, 5, 5, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
