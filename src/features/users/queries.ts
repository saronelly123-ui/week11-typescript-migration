import { useQuery } from "@tanstack/react-query";
import { fetchUsers, fetchUserById } from "../../api/users";
import type { UserQueryParams } from "../../types/user.types";
// Literal tuple keys prevent unrelated query keys from being treated as equivalent.
export const userKeys = {
 all: ["users"] as const, lists: () => [...userKeys.all,"list"] as const,
 list: (params: UserQueryParams) => [...userKeys.lists(),params] as const,
 details: () => [...userKeys.all,"detail"] as const,
 detail: (id: number) => [...userKeys.details(),id] as const,
};
export function useUsers(params: UserQueryParams) { return useQuery({ queryKey: userKeys.list(params), queryFn: ({ signal }) => fetchUsers(params,signal), placeholderData: (previousData) => previousData }); }
export function useUser(id: number, initialData?: Awaited<ReturnType<typeof fetchUserById>>) { return useQuery({ queryKey: userKeys.detail(id), queryFn: ({ signal }) => fetchUserById(id,signal), enabled: id > 0, initialData }); }
