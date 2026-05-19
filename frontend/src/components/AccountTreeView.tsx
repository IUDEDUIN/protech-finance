import { useState } from 'react'
import type { AccountNode } from '../types/financial'
import { copFormat } from '../services/api'
import SectionHeader from './SectionHeader'

const LEVEL_STYLES = [
  { row: 'bg-protech text-white hover:bg-protech-mid',      indent: 0,   font: 'font-bold text-sm' },
  { row: 'bg-protech-light text-protech-dark hover:bg-emerald-100', indent: 20, font: 'font-semibold text-sm' },
  { row: 'bg-gray-50 text-gray-800 hover:bg-gray-100',      indent: 40,  font: 'font-medium text-xs' },
  { row: 'bg-white text-gray-700 hover:bg-gray-50',          indent: 56,  font: 'text-xs' },
  { row: 'bg-white text-gray-500 hover:bg-gray-50',          indent: 72,  font: 'text-[11px]' },
]

interface RowProps { node: AccountNode; depth: number; search: string }

function TreeRow({ node, depth, search }: RowProps) {
  const [open, setOpen] = useState(depth < 1)
  const hasChildren = node.children.length > 0

  const q = search.toLowerCase()
  const selfMatch = !q || node.label.toLowerCase().includes(q) || node.code.toLowerCase().includes(q)
  const childMatch = !q || node.children.some((c) =>
    c.label.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
  )
  if (!selfMatch && !childMatch) return null

  const s = LEVEL_STYLES[Math.min(depth, 4)]

  const chevronColor = depth === 0 ? 'text-white/70' : 'text-protech'

  return (
    <>
      <tr className={`border-b border-gray-100 transition-colors ${s.row}`}>
        <td className="py-2 pr-2" style={{ paddingLeft: `${12 + s.indent}px` }}>
          <div className="flex items-center gap-1.5">
            {hasChildren ? (
              <button onClick={() => setOpen((o) => !o)}
                className={`w-4 h-4 flex items-center justify-center rounded transition-transform ${chevronColor}`}>
                <svg className={`w-3 h-3 transition-transform ${open ? 'rotate-90' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <span className="w-4 inline-block" />
            )}
            <span className={`truncate max-w-[300px] ${s.font}`}>{node.label}</span>
          </div>
        </td>
        <td className="py-2 px-3 text-right text-[11px] tabular-nums opacity-70">{copFormat(node.saldo_inicial, true)}</td>
        <td className="py-2 px-3 text-right text-[11px] tabular-nums font-medium text-blue-700">{copFormat(node.debitos, true)}</td>
        <td className="py-2 px-3 text-right text-[11px] tabular-nums font-medium text-amber-700">{copFormat(node.creditos, true)}</td>
        <td className="py-2 px-3 text-right text-[11px] tabular-nums">
          <span className={`font-bold ${node.saldo_final < 0 ? 'text-red-600' : depth === 0 ? 'text-white' : 'text-gray-800'}`}>
            {copFormat(node.saldo_final, true)}
          </span>
        </td>
      </tr>
      {open && hasChildren && node.children.map((child, i) => (
        <TreeRow key={`${child.code}-${i}`} node={child} depth={depth + 1} search={search} />
      ))}
    </>
  )
}

interface Props { data: AccountNode[] }

export default function AccountTreeView({ data }: Props) {
  const [search, setSearch] = useState('')

  return (
    <div className="card p-6">
      <SectionHeader
        title="Plan de Cuentas — Balance de Prueba"
        subtitle="Exploración jerárquica Nivel 1 → Nivel 5 → Tercero"
        action={
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Buscar cuenta o tercero…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-protech/30 focus:border-protech w-56"
            />
          </div>
        }
      />
      <div className="overflow-auto max-h-[580px] rounded-xl border border-gray-100">
        <table className="w-full text-left">
          <thead className="sticky top-0 z-10">
            <tr className="bg-gray-800 text-white">
              {['Cuenta / Tercero', 'Saldo Inicial', 'Débitos', 'Créditos', 'Saldo Final'].map((h, i) => (
                <th key={h} className={`py-2.5 text-[10px] font-semibold uppercase tracking-wider ${i === 0 ? 'pl-3 pr-2' : 'px-3 text-right'}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((node, i) => (
              <TreeRow key={`${node.code}-${i}`} node={node} depth={0} search={search} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
