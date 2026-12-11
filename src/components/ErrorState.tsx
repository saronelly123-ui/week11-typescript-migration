interface ErrorStateProps { onRetry: () => void; message?: string }
export function ErrorState({ onRetry, message }: ErrorStateProps) {
 return <div role="alert" className="bg-[#0c1a2a] px-6 py-14 text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/20 bg-rose-400/10 text-xl text-rose-300" aria-hidden="true">!</div><h3 className="font-semibold text-white">Ntibyashobotse kuzana amakuru</h3><p className="mx-auto mt-1 max-w-md text-sm text-slate-400">{message || "Reba internet yawe wongere ugerageze."}</p><button type="button" onClick={onRetry} className="mt-4 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-bold text-[#06202b] transition hover:bg-cyan-300">Ongera ugerageze</button></div>;
}
