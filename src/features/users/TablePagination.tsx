type PageItem = number | "…";
function getPages(current: number, total: number): PageItem[] {
 if (total <= 5) return Array.from({ length: total }, (_, index) => index + 1);
 if (current <= 3) return [1,2,3,4,"…",total];
 if (current >= total - 2) return [1,"…",total - 3,total - 2,total - 1,total];
 return [1,"…",current - 1,current,current + 1,"…",total];
}
interface TablePaginationProps { page: number; pageSize: number; total: number; onPageChange: (page: number) => void; disabled?: boolean }
export function TablePagination({ page, pageSize, total, onPageChange, disabled = false }: TablePaginationProps) {
 const pageCount = Math.max(1, Math.ceil(total / pageSize)); const pages = getPages(page, pageCount);
 return <nav aria-label="Members table pagination" className="flex flex-col gap-3 border-t border-slate-800 bg-[#101f31] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"><p className="text-xs text-slate-400">{total === 0 ? "Nta banyamuryango babonetse" : `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize,total)} of ${total} members`}</p><div className="flex flex-wrap items-center gap-1.5"><button type="button" disabled={page <= 1 || disabled} onClick={() => onPageChange(page - 1)} className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 disabled:opacity-35">Previous</button>{pages.map((item,index) => item === "…" ? <span key={`ellipsis-${index}`} className="px-1.5 text-slate-600" aria-hidden="true">…</span> : <button key={item} type="button" disabled={disabled} onClick={() => onPageChange(item)} aria-label={`Go to page ${item}`} aria-current={page === item ? "page" : undefined} className={`min-w-9 rounded-lg px-3 py-2 text-xs font-semibold ${page === item ? "bg-cyan-500 text-[#06202b]" : "border border-slate-700 text-slate-300 hover:border-cyan-500"}`}>{item}</button>)}<button type="button" disabled={page >= pageCount || disabled} onClick={() => onPageChange(page + 1)} className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 disabled:opacity-35">Next</button></div></nav>;
}
