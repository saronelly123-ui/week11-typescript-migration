
import { api } from "./client";
import { userResponseSchema, usersResponseSchema } from "../schemas/user.schema";
import { localizeMember } from "../data/rwandaMembers";
import type { UserQueryParams } from "../types/user.types";

const FIELDS = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "age",
  "gender",
  "company",
  "address",
].join(",");

export async function fetchUsers(
  {
    page = 1,
    pageSize = 10,
    sortBy = "firstName",
    order = "asc",
    q = "",
    gender = "",
  }: UserQueryParams,
  signal?: AbortSignal,
) {
  const skip = (page - 1) * pageSize;

  // Search through the localized Rwanda demo records.
  if (q.trim()) {
    const { data } = await api.get<unknown>("/users", {
      params: {
        limit: 0,
        skip: 0,
        select: FIELDS,
      },
      signal,
    });

    const parsed = usersResponseSchema.safeParse(data);

    if (!parsed.success) {
      throw new Error(
        "Server returned member data in an unexpected format. Please try again later.",
      );
    }

    const searchTerm = q.trim().toLowerCase();

    const filteredUsers = parsed.data.users
      .map(localizeMember)
      .filter((user) => {
        const searchableText = [
          user.firstName,
          user.lastName,
          user.email,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(searchTerm);
      })
      .sort((a, b) => {
        const first = a[sortBy];
        const second = b[sortBy];

        const comparison =
          typeof first === "number" && typeof second === "number"
            ? first - second
            : String(first ?? "").localeCompare(String(second ?? ""));

        return order === "asc" ? comparison : -comparison;
      });

    return {
      ...parsed.data,
      users: filteredUsers.slice(skip, skip + pageSize),
      total: filteredUsers.length,
      skip,
      limit: pageSize,
    };
  }

  // Keep normal pagination, sorting and gender filtering server-side.
  let endpoint = "/users";

  const params: Record<string, string | number> = {
    limit: pageSize,
    skip,
    select: FIELDS,
  };

  if (gender) {
    endpoint = "/users/filter";
    params.key = "gender";
    params.value = gender;
  }

  if (!gender) {
    params.sortBy = sortBy;
    params.order = order;
  }

  const { data } = await api.get<unknown>(endpoint, {
    params,
    signal,
  });

  const parsed = usersResponseSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      "Server returned member data in an unexpected format. Please try again later.",
    );
  }

  return parsed.data;
}

export async function fetchUserById(
  id: number,
  signal?: AbortSignal,
) {
  const { data } = await api.get<unknown>(`/users/${id}`, {
    signal,
  });

  const parsed = userResponseSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      "Server returned member data in an unexpected format.",
    );
  }

  return parsed.data;
}
