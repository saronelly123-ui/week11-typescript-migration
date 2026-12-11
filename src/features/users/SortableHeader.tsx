import type { SortField, SortOrder } from "../../types/user.types";
interface SortableHeaderProps { label: string; field: SortField; sortBy: SortField; order: SortOrder; onSort: (field: SortField) => void; className?: string }
export function SortableHeader({ label, field, sortBy, order, onSort, className = "" }: SortableHeaderProps) {
 const active = sortBy === field; const ariaSort = active ? (order === "asc" ? "ascending" : "descending") : "none";
 return <th scope="col" aria-sort={ariaSort} className={`whitespace-nowrap px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-300 ${className}`}><button type="button" onClick={() => onSort(field)} className="inline-flex items-center gap-2 rounded transition hover:text-cyan-300" aria-label={`Sort by ${label}${active ? `, currently ${order === "asc" ? "ascending" : "descending"}` : ""}`}>{label}<span aria-hidden="true" className={active ? "text-cyan-300" : "text-slate-600"}>{active ? (order === "asc" ? "↑" : "↓") : "↕"}</span></button></th>;
}
