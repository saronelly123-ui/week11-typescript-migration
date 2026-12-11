// Literal tuple is required for the Gender union and the matching Zod enum.
export const GENDERS = ["female", "male"] as const;
export type Gender = (typeof GENDERS)[number];
// Literal tuple keeps sortable fields restricted to supported API properties.
export const SORT_FIELDS = ["firstName", "lastName", "age", "email"] as const;
export type SortField = (typeof SORT_FIELDS)[number];
export type SortOrder = "asc" | "desc";
export type PageSize = 10 | 20 | 50;
export interface Company { name: string; title?: string; department?: string }
export interface Address { address?: string; city?: string; state?: string }
export interface User {
  id: number; firstName: string; lastName: string; email: string; phone: string;
  age: number; gender: Gender; company: Company; address?: Address;
}
export type Member = Pick<User, "id" | "firstName" | "lastName" | "email" | "phone" | "age" | "gender" | "company">;
export type UserSummary = Pick<User, "id" | "firstName" | "lastName" | "email">;
export type UserUpdate = Partial<Omit<User, "id">>;
export interface UsersResponse { users: User[]; total: number; skip: number; limit: number }
export interface UserQueryParams { page: number; pageSize: PageSize; sortBy: SortField; order: SortOrder; q: string; gender: Gender | "" }
export type TableChange = Partial<UserQueryParams>;
export type RequestState<T> = { status: "idle" } | { status: "loading" } | { status: "success"; data: T } | { status: "error"; message: string };
export type SortLabelMap = Record<SortField, string>;
