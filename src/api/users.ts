import { api } from "./client";
import { userResponseSchema, usersResponseSchema } from "../schemas/user.schema";
import type { UserQueryParams } from "../types/user.types";
const FIELDS = ["firstName", "lastName", "email", "phone", "age", "gender", "company", "address"].join(",");
export async function fetchUsers({ page = 1, pageSize = 10, sortBy = "firstName", order = "asc", q = "", gender = "" }: UserQueryParams, signal?: AbortSignal) {
  const skip = (page - 1) * pageSize;
  let endpoint = "/users";
  let params: Record<string, string | number> = { limit: pageSize, skip, select: FIELDS };
  if (q.trim()) { endpoint = "/users/search"; params = { ...params, q: q.trim() }; }
  else if (gender) { endpoint = "/users/filter"; params = { ...params, key: "gender", value: gender }; }
  if (!gender) { params.sortBy = sortBy; params.order = order; }
  const { data } = await api.get<unknown>(endpoint, { params, signal });
  const parsed = usersResponseSchema.safeParse(data);
  if (!parsed.success) throw new Error("Server returned member data in an unexpected format. Please try again later.");
  return parsed.data;
}
export async function fetchUserById(id: number, signal?: AbortSignal) {
  const { data } = await api.get<unknown>(`/users/${id}`, { signal });
  const parsed = userResponseSchema.safeParse(data);
  if (!parsed.success) throw new Error("Server returned member data in an unexpected format.");
  return parsed.data;
}
