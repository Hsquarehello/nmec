import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  checkLoginAttempt,
  recordFailedLogin,
  resetLoginAttempts,
} from "@/lib/auth/login-throttle";

describe("login throttle", () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it("allows a bounded number of failures then locks the normalized account", () => {
    const email = "admin@example.com";
    resetLoginAttempts(email);

    expect(checkLoginAttempt(email)).toBe(true);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      recordFailedLogin(email);
    }

    expect(checkLoginAttempt(email)).toBe(false);
  });

  it("allows login again after a successful credential check", () => {
    const email = "admin@example.com";
    recordFailedLogin(email);
    resetLoginAttempts(email);
    expect(checkLoginAttempt(email)).toBe(true);
  });
});
