type LoginAttempt = {
  failures: number;
  retryAfter: number;
};

const attempts = new Map<string, LoginAttempt>();
const MAX_FAILURES = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

export function checkLoginAttempt(email: string) {
  const attempt = attempts.get(email);
  if (!attempt) return true;
  if (Date.now() >= attempt.retryAfter) {
    attempts.delete(email);
    return true;
  }
  return attempt.failures < MAX_FAILURES;
}

export function recordFailedLogin(email: string) {
  const attempt = attempts.get(email);
  const failures = (attempt?.failures ?? 0) + 1;
  attempts.set(email, {
    failures,
    retryAfter: Date.now() + LOCKOUT_MS,
  });
}

export function resetLoginAttempts(email: string) {
  attempts.delete(email);
}
