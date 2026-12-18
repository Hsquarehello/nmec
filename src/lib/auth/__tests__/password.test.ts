import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

describe("password hashing", () => {
  it("verifies the original password and rejects a different password", async () => {
    const password = "test-password-for-admin";
    const encodedHash = await hashPassword(password);

    await expect(verifyPassword(password, encodedHash)).resolves.toBe(true);
    await expect(
      verifyPassword("different-password", encodedHash),
    ).resolves.toBe(false);
  }, 15_000);

  it.each([
    ["empty", ""],
    ["unsupported", "argon2$parameters$salt$key"],
    ["malformed", "scrypt$32768$8$1$short$short"],
  ])("rejects an %s encoded hash without throwing", async (_case, encodedHash) => {
    await expect(
      verifyPassword("test-password-for-admin", encodedHash),
    ).resolves.toBe(false);
  });
});
