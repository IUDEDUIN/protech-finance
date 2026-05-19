interface Props {
  title: string
  value: string
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'purple' | 'gold'
  icon?: React.ReactNode
  detail?: string
}

import type React from 'react'

const variants = {
  default: {
    wrap:  'bg-white border border-gray-100',
    icon:  'bg-blue-50 text-blue-600',
    title: 'text-gray-500',
    val:   'text-gray-900',
    sub:   'text-gray-400',
    trend: { up: 'text-emerald-600 bg-emerald-50', down: 'text-red-600 bg-red-50', neutral: 'text-gray-500 bg-gray-100' },
  },
  success: {
    wrap:  'bg-gradient-to-br from-emerald-500 to-emerald-700',
    icon:  'bg-white/20 text-white',
    title: 'text-white/70',
    val:   'text-white',
    sub:   'text-white/60',
    trend: { up: 'text-white bg-white/20', down: 'text-white bg-white/20', neutral: 'text-white/60 bg-white/10' },
  },
  danger: {
    wrap:  'bg-gradient-to-br from-red-500 to-red-700',
    icon:  'bg-white/20 text-white',
    title: 'text-white/70',
    val:   'text-white',
    sub:   'text-white/60',
    trend: { up: 'text-white bg-white/20', down: 'text-white bg-white/20', neutral: 'text-white/60 bg-white/10' },
  },
  warning: {
    wrap:  'bg-gradient-to-br from-amber-400 to-amber-600',
    icon:  'bg-white/20 text-white',
    title: 'text-white/70',
    val:   'text-white',
    sub:   'text-white/60',
    trend: { up: 'text-white bg-white/20', down: 'text-white bg-white/20', neutral: 'text-white/60 bg-white/10' },
  },
  purple: {
    wrap:  'bg-gradient-to-br from-violet-500 to-violet-700',
    icon:  'bg-white/20 text-white',
    title: 'text-white/70',
    val:   'text-white',
    sub:   'text-white/60',
    trend: { up: 'text-white bg-white/20', down: 'text-white bg-white/20', neutral: 'text-white/60 bg-white/10' },
  },
  gold: {
    wrap:  'bg-gradient-to-br from-protech-gold to-amber-700',
    icon:  'bg-white/20 text-white',
    title: 'text-white/70',
    val:   'text-white',
    sub:   'text-white/60',
    trend: { up: 'text-white bg-white/20', down: 'text-white bg-white/20', neutral: 'text-white/60 bg-white/10' },
  },
}

const trendSymbol = { up: '▲', down: '▼', neutral: '—' }
const trendLabel  = { up: 'Favorable', down: 'Desfavorable', neutral: 'Estable' }

export default function KPICard({ title, value, subtitle, trend = 'neutral', variant = 'default', icon, detail }: Props) {
  const v = variants[variant]

  return (
    <div className={`${v.wrap} rounded-2xl p-5 shadow-card-md flex flex-col gap-3 transition-transform hover:-translate-y-0.5 hover:shadow-lg`}>
      <div className="flex items-start justify-between">
        <span className={`text-xs font-semibold uppercase tracking-widest ${v.title}`}>{title}</span>
        {icon && (
          <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${v.icon} shrink-0`}>
            {icon}
          </span>
        )}
      </div>

      <div>
        <p className={`text-[1.65rem] font-bold leading-none tracking-tight ${v.val}`}>{value}</p>
        {detail && <p className={`text-xs mt-1.5 font-medium ${v.sub}`}>{detail}</p>}
      </div>

      {(subtitle || trend !== 'neutral') && (
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/10">
          {subtitle && <span className={`text-xs ${v.sub}`}>{subtitle}</span>}
          {trend !== 'neutral' && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${v.trend[trend]}`}>
              {trendSymbol[trend]} {trendLabel[trend]}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
