type Tab = 'dashboard' | 'balance' | 'gyp' | 'cuentas'

const NAV = [
  {
    id: 'dashboard' as Tab,
    label: 'Dashboard',
    sub: 'Resumen ejecutivo',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: 'balance' as Tab,
    label: 'Balance General',
    sub: 'Activo · Pasivo · Patrimonio',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    id: 'gyp' as Tab,
    label: 'Estado G & P',
    sub: 'Ganancias y Pérdidas',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ),
  },
  {
    id: 'cuentas' as Tab,
    label: 'Plan de Cuentas',
    sub: 'Árbol jerárquico Nv1→5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
]

interface Props {
  active: Tab
  onChange: (t: Tab) => void
  periodo: string
}

export default function Sidebar({ active, onChange, periodo }: Props) {
  return (
    <aside className="fixed top-0 left-0 h-screen w-[260px] bg-protech-sidebar shadow-sidebar z-30 flex flex-col overflow-hidden">
      {/* Logo area */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img
            src="/logo-protech.jpg"
            alt="Protech Logo"
            className="h-14 w-auto object-contain rounded-lg bg-white/10 p-1"
          />
        </div>
        <div className="mt-3">
          <p className="text-white/50 text-[10px] uppercase tracking-widest font-medium">Sistema Financiero</p>
          <p className="text-protech-gold-light text-xs font-semibold mt-0.5 leading-tight">
            COMERCIALIZADORA<br />PROTECH SAS
          </p>
        </div>
      </div>

      {/* Period badge */}
      <div className="mx-4 mt-4 px-3 py-2 rounded-xl bg-white/8 border border-white/10">
        <p className="text-white/40 text-[9px] uppercase tracking-wider">Período analizado</p>
        <p className="text-white text-xs font-semibold mt-0.5">{periodo}</p>
        <p className="text-white/40 text-[9px] mt-0.5">NIT 900050220-2</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-6 space-y-1 overflow-y-auto">
        {NAV.map(({ id, label, sub, icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-150 group ${
                isActive
                  ? 'bg-protech-gold text-white shadow-md'
                  : 'text-white/65 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-white/50 group-hover:text-white/80'}>
                {icon}
              </span>
              <div>
                <p className={`text-sm font-semibold leading-tight ${isActive ? 'text-white' : ''}`}>{label}</p>
                <p className={`text-[10px] leading-tight mt-0.5 ${isActive ? 'text-white/75' : 'text-white/35'}`}>{sub}</p>
              </div>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white opacity-90" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10">
        <p className="text-white/30 text-[9px] text-center leading-relaxed">
          Protech Finance v1.0<br />
          Normas Locales · PCGA Colombia
        </p>
      </div>
    </aside>
  )
}
