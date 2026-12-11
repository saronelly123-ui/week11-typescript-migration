import { useEffect, useMemo, useReducer } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { fetchUsers } from "../../api/users";
import { localizeMember } from "../../data/rwandaMembers";
import { EmptyState } from "../../components/EmptyState";
import { ErrorState } from "../../components/ErrorState";
import { useDebounce } from "../../hooks/useDebounce";
import { useTableParams } from "../../hooks/useTableParams";
import type { SortField } from "../../types/user.types";
import { SortableHeader } from "./SortableHeader";
import { TablePagination } from "./TablePagination";
import { TableToolbar } from "./TableToolbar";
import { userKeys, useUsers } from "./queries";
import { initialTableUiState, tableUiReducer } from "./tableUi.reducer";
function SkeletonRows() { return <>{Array.from({ length: 8 }, (_, row) => <tr key={row} className="animate-pulse border-b border-slate-800">{Array.from({ length: 6 }, (_, cell) => <td key={cell} className="px-4 py-4"><div className="h-3 rounded bg-slate-700"/></td>)}</tr>)}</>; }
export function UsersTable() {
 const { params,update } = useTableParams(); const queryClient = useQueryClient();
 const [uiState,dispatch] = useReducer(tableUiReducer,{ ...initialTableUiState,searchInput: params.q }); const searchInput = uiState.searchInput; const setSearchInput = (value: string) => dispatch({ type: "search/changed",payload: value }); const debouncedSearch = useDebounce(searchInput,400);
 useEffect(() => { dispatch({ type: "search/changed",payload: params.q }); },[params.q]);
 useEffect(() => { if (debouncedSearch !== params.q) update({ q: debouncedSearch }); },[debouncedSearch,params.q,update]);
 const query = useUsers(params); const users = (query.data?.users ?? []).map(localizeMember); const total = query.data?.total ?? 0;
 useEffect(() => { const nextPage = params.page + 1; if (query.data && nextPage <= Math.ceil(total / params.pageSize)) { const nextParams = { ...params,page: nextPage }; void queryClient.prefetchQuery({ queryKey: userKeys.list(nextParams),queryFn: ({ signal }) => fetchUsers(nextParams,signal) }); } },[params,total,query.data,queryClient]);
 const handleSort = (field: SortField) => { const order = params.sortBy === field && params.order === "asc" ? "desc" : "asc"; update({ sortBy: field,order }); };
 const summary = useMemo(() => params.q ? `Search results for “${params.q}”` : params.gender ? `${params.gender[0]?.toUpperCase()}${params.gender.slice(1)} members` : "Cooperative member records",[params.q,params.gender]);
 const clearFilters = () => { dispatch({ type: "search/cleared" }); update({ q:"",gender:"",page:1 }); };
 return <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0c1a2a] shadow-[0_18px_55px_rgba(0,0,0,0.28)]"><div className="flex flex-col gap-2 bg-[#0c1a2a] px-4 pb-4 pt-5 sm:px-6"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold text-white">{summary}</h3><span className="text-xs text-slate-500">Rwanda demo directory · 208 sample records</span></div></div>
 <TableToolbar search={searchInput} onSearch={setSearchInput} gender={params.gender} onGender={(gender) => { dispatch({ type: "search/cleared" }); update({ gender,q:"" }); }} pageSize={params.pageSize} onPageSize={(pageSize) => update({ pageSize })} isFetching={query.isFetching && !query.isPending}/>
 {query.isError && !query.data ? <ErrorState onRetry={() => { void query.refetch(); }} message={query.error.message}/> : <><div className={`overflow-x-auto transition-opacity ${query.isPlaceholderData ? "opacity-60" : "opacity-100"}`}><table className="min-w-[850px] w-full divide-y divide-slate-800 text-sm"><caption className="sr-only">Cooperative members with contact and demographic information</caption><thead className="bg-[#14263a]"><tr><SortableHeader label="Member name" field="firstName" sortBy={params.sortBy} order={params.order} onSort={handleSort}/><SortableHeader label="Email" field="email" sortBy={params.sortBy} order={params.order} onSort={handleSort}/><th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-300">Phone</th><SortableHeader label="Age" field="age" sortBy={params.sortBy} order={params.order} onSort={handleSort}/><th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-300">Gender</th><th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-300">Company</th></tr></thead><tbody className="divide-y divide-slate-800 bg-[#0c1a2a]">{query.isPending ? <SkeletonRows/> : users.map((user) => <tr key={user.id} className="transition-colors hover:bg-cyan-400/[0.06]"><th scope="row" className="whitespace-nowrap px-4 py-4 text-left font-semibold text-slate-100">{user.firstName} {user.lastName}</th><td className="whitespace-nowrap px-4 py-4 text-slate-300">{user.email}</td><td className="whitespace-nowrap px-4 py-4 text-slate-300">{user.phone}</td><td className="px-4 py-4 text-slate-300">{user.age}</td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${user.gender === "female" ? "bg-fuchsia-400/10 text-fuchsia-300" : "bg-sky-400/10 text-sky-300"}`}>{user.gender}</span></td><td className="whitespace-nowrap px-4 py-4 text-slate-300">{user.company.name || "—"}</td></tr>)}</tbody></table></div>
 {!query.isPending && users.length === 0 && <EmptyState onClear={clearFilters}/>} {query.isError && query.data && <div role="status" className="m-4 rounded-lg border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-200">Refresh failed. Showing previously loaded results. <button className="font-bold underline" onClick={() => { void query.refetch(); }}>Retry</button></div>}
 <TablePagination page={params.page} pageSize={params.pageSize} total={total} onPageChange={(page) => update({ page })} disabled={query.isPending}/></>}
 </section>;
}
