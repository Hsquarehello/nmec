import { describe, expect, it } from "vitest";
import { loginCredentialsSchema } from "@/lib/validation/auth";

describe("login credentials Zod schema", () => {
  it("normalizes a valid email and password", () => {
    const result = loginCredentialsSchema.safeParse({
      email: " ADMIN@Example.COM ",
      password: "valid-password",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("admin@example.com");
    }
  });

  it("rejects malformed email and short passwords", () => {
    expect(
      loginCredentialsSchema.safeParse({
        email: "not-an-email",
        password: "short",
      }).success,
    ).toBe(false);
  });
});
