import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import type { BalanceSummary } from '../types/financial'
import { copFormat } from '../services/api'
import SectionHeader from './SectionHeader'

const PALETTE = ['#2d5c2d', '#c0392b', '#a07830']

const RADIAN = Math.PI / 180
function CustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) {
  if (percent < 0.04) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.55
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      fontSize={12} fontWeight={700} fontFamily="Inter">
      {`${(percent * 100).toFixed(1)}%`}
    </text>
  )
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 min-w-[180px]">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{d.name}</p>
      <p className="text-base font-bold text-gray-900">{copFormat(d.value)}</p>
      <p className="text-xs text-gray-400 mt-0.5">{(d.percent * 100).toFixed(2)}% del total</p>
    </div>
  )
}

interface Props { data: BalanceSummary }

export default function BalancePieChart({ data }: Props) {
  const chartData = [
    { name: 'Activo Total',    value: data.activo_total },
    { name: 'Pasivo Total',    value: data.pasivo_total },
    { name: 'Patrimonio',      value: data.patrimonio_total },
  ]

  const subItems = [
    { label: 'Activo Corriente',     val: data.activo_corriente,    color: 'bg-protech' },
    { label: 'Activo No Corriente',  val: data.activo_no_corriente, color: 'bg-protech-mid' },
    { label: 'Pasivo Corriente',     val: data.pasivo_corriente,    color: 'bg-red-600' },
    { label: 'Patrimonio Neto',      val: data.patrimonio_total,    color: 'bg-protech-gold' },
  ]

  return (
    <div className="card p-6">
      <SectionHeader title="Estructura Financiera" subtitle="Distribución Activo · Pasivo · Patrimonio" />
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={chartData} cx="50%" cy="50%" outerRadius={105} innerRadius={40}
            dataKey="value" labelLine={false} label={CustomLabel} strokeWidth={2} stroke="#fff">
            {chartData.map((_, i) => <Cell key={i} fill={PALETTE[i]} />)}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(v) => <span className="text-xs text-gray-600 font-medium">{v}</span>}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-2 mt-3">
        {subItems.map(({ label, val, color }) => (
          <div key={label} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
            <span className={`w-2 h-2 rounded-full shrink-0 ${color}`} />
            <div>
              <p className="text-[10px] text-gray-400 leading-none">{label}</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{copFormat(val, true)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
