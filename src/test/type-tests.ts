import type { ComponentProps } from "react";
import type { Gender, PageSize, SortField, UserQueryParams } from "../types/user.types";
import { EmptyState } from "../components/EmptyState";
const validGender: Gender = "female";
const validPageSize: PageSize = 20;
const validSort: SortField = "email";
const validProps: ComponentProps<typeof EmptyState> = { onClear: () => undefined };
void [validGender,validPageSize,validSort,validProps];
// @ts-expect-error Gender only accepts the two supported API values.
const badGender: Gender = "other";
// @ts-expect-error Page size must be one of the supported server values.
const badPageSize: PageSize = 15;
// @ts-expect-error Sort keys are restricted to the server-supported fields.
const badSort: SortField = "phone";
// @ts-expect-error EmptyState requires its clear callback.
const badProps: ComponentProps<typeof EmptyState> = {};
// @ts-expect-error The query state requires a page number.
const badParams: UserQueryParams = { pageSize: 10,sortBy: "firstName",order: "asc",q: "",gender: "" };
void [badGender,badPageSize,badSort,badProps,badParams];
