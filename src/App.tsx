import { UsersTable } from "./features/users/UsersTable"

export default function App() {
  return (
    <div className="min-h-screen bg-[#07111f] text-slate-100">
      <header className="border-b border-cyan-900/50 bg-[#0b1929] shadow-[0_12px_40px_rgba(0,0,0,0.22)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-300" aria-hidden="true">✦</div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-cyan-300">Kigali Cooperative</p>
              <h1 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">Abanyamuryango</h1>
              <p className="text-xs text-slate-400">Members directory</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Demo directory
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Member management</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">All members</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Shakisha, tondeka kandi uyungurure amakuru y’abanyamuryango. Table settings are saved in the URL.
          </p>
        </div>
        <UsersTable />
        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          Rwanda demo directory · Week 9 · Advanced Frontend Web Development
        </footer>
      </main>
    </div>
  )
}
