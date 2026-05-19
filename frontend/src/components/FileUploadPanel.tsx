import { useRef, useState } from 'react'
import { api } from '../services/api'

interface Props { onReloaded: () => void }

function UploadButton({ label, color, onClick, loading }: {
  label: string; color: string; onClick: () => void; loading: boolean
}) {
  return (
    <button onClick={onClick} disabled={loading}
      className={`flex items-center gap-2 text-xs font-semibold text-white px-4 py-2.5 rounded-xl transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 shadow-sm ${color}`}>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
      </svg>
      {label}
    </button>
  )
}

export default function FileUploadPanel({ onReloaded }: Props) {
  const balanceRef = useRef<HTMLInputElement>(null)
  const gypRef     = useRef<HTMLInputElement>(null)
  const [status, setStatus]   = useState<{ msg: string; ok: boolean } | null>(null)
  const [loading, setLoading] = useState(false)

  async function handle(type: 'balance' | 'gyp', file: File) {
    setLoading(true); setStatus(null)
    try {
      const r = type === 'balance' ? await api.uploadBalance(file) : await api.uploadGyp(file)
      setStatus({ msg: r.message, ok: true })
      onReloaded()
    } catch (e: any) {
      setStatus({ msg: e.message, ok: false })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card px-5 py-4 flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 mr-2">
        <div className="w-8 h-8 rounded-lg bg-protech-light flex items-center justify-center">
          <svg className="w-4 h-4 text-protech" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-700">Actualizar datos</p>
          <p className="text-[10px] text-gray-400">Cargue una nueva versión de los archivos</p>
        </div>
      </div>

      <input ref={balanceRef} type="file" accept=".xlsx,.xls" className="hidden"
        onChange={(e) => e.target.files?.[0] && handle('balance', e.target.files[0])} />
      <UploadButton label="Balance de Prueba" color="bg-protech hover:bg-protech-mid"
        onClick={() => balanceRef.current?.click()} loading={loading} />

      <input ref={gypRef} type="file" accept=".xlsx,.xls" className="hidden"
        onChange={(e) => e.target.files?.[0] && handle('gyp', e.target.files[0])} />
      <UploadButton label="Estado G & P" color="bg-protech-gold hover:bg-amber-700"
        onClick={() => gypRef.current?.click()} loading={loading} />

      {loading && (
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="w-4 h-4 border-2 border-protech/30 border-t-protech rounded-full animate-spin" />
          Procesando archivo…
        </div>
      )}
      {status && (
        <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${
          status.ok ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {status.ok ? '✓' : '✗'} {status.msg}
        </span>
      )}
    </div>
  )
}
