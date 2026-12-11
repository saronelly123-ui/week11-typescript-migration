import { describe, expect, it } from "vitest";
import { usersResponseSchema, userSchema } from "../schemas/user.schema";
const validUser = { id: 1,firstName: "Aline",lastName: "Uwase",email: "aline@example.com",phone: "0780000000",age: 25,gender: "female",company: { name: "Irembo" } };
describe("API response schemas", () => {
 it("accepts a valid user record", () => { expect(userSchema.safeParse(validUser).success).toBe(true); });
 it("rejects an unsupported gender", () => { expect(userSchema.safeParse({ ...validUser,gender: "unknown" }).success).toBe(false); });
 it("rejects an invalid email", () => { expect(userSchema.safeParse({ ...validUser,email: "not-an-email" }).success).toBe(false); });
 it("accepts a valid paginated response", () => { expect(usersResponseSchema.safeParse({ users: [validUser],total: 1,skip: 0,limit: 10 }).success).toBe(true); });
 it("rejects malformed pagination metadata", () => { expect(usersResponseSchema.safeParse({ users: [validUser],total: -1,skip: 0,limit: 10 }).success).toBe(false); });
 it("rejects missing company data", () => { expect(userSchema.safeParse({ ...validUser,company: null }).success).toBe(false); });
});
