import { z } from "zod";
import { GENDERS } from "../types/user.types";
const companySchema = z.object({ name: z.string(), title: z.string().optional(), department: z.string().optional() });
const addressSchema = z.object({ address: z.string().optional(), city: z.string().optional(), state: z.string().optional() }).optional();
export const userSchema = z.object({
  id: z.number().int().positive(), firstName: z.string(), lastName: z.string(), email: z.email(),
  phone: z.string(), age: z.number().int().nonnegative(), gender: z.enum(GENDERS),
  company: companySchema, address: addressSchema,
});
export const usersResponseSchema = z.object({ users: z.array(userSchema), total: z.number().int().nonnegative(), skip: z.number().int().nonnegative(), limit: z.number().int().positive() });
export const userResponseSchema = userSchema;
export type ValidatedUser = z.infer<typeof userSchema>;
export type ValidatedUsersResponse = z.infer<typeof usersResponseSchema>;
