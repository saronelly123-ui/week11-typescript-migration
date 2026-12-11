import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { Gender, PageSize, SortField, SortOrder, TableChange, UserQueryParams } from "../types/user.types";
const DEFAULTS: UserQueryParams = { page: 1, pageSize: 10, sortBy: "firstName", order: "asc", q: "", gender: "" };
const ALLOWED_PAGE_SIZES: readonly PageSize[] = [10,20,50];
const ALLOWED_SORTS: readonly SortField[] = ["firstName","lastName","age","email"];
const isGender = (value: string | null): value is Gender => value === "female" || value === "male";
export function useTableParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = useMemo<UserQueryParams>(() => {
    const rawPage = Number(searchParams.get("page")); const rawSize = Number(searchParams.get("pageSize"));
    const requestedSort = searchParams.get("sortBy"); const requestedOrder = searchParams.get("order");
    const requestedGender = searchParams.get("gender");
    const sortBy = ALLOWED_SORTS.find((item) => item === requestedSort) ?? DEFAULTS.sortBy;
    const pageSize = ALLOWED_PAGE_SIZES.find((item) => item === rawSize) ?? DEFAULTS.pageSize;
    return { page: Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1, pageSize, sortBy, order: requestedOrder === "desc" ? "desc" : "asc", q: searchParams.get("q") ?? "", gender: isGender(requestedGender) ? requestedGender : "" };
  }, [searchParams]);
  const update = useCallback((changes: TableChange) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (Object.keys(changes).some((key) => key !== "page")) next.set("page", "1");
      const changeKeys = ["page", "pageSize", "sortBy", "order", "q", "gender"] as const; // Safe: these are the complete keys of UserQueryParams.
      changeKeys.forEach((key) => {
        if (!(key in changes)) return;
        const value = changes[key];
        if (value === "" || value === null || value === undefined) next.delete(key); else next.set(key, String(value));
      });
      if (changes.q !== undefined && changes.q.trim()) next.delete("gender");
      if (changes.gender !== undefined && changes.gender) next.delete("q");
      changeKeys.forEach((key) => { if (next.get(key) === String(DEFAULTS[key])) next.delete(key); });
      return next;
    });
  }, [setSearchParams]);
  return { params, update } as const; // Preserve the hook result as a readonly tuple-like object shape for inference.
}
