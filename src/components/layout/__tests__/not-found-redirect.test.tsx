import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { replace } = vi.hoisted(() => ({
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

import NotFoundRedirect from "@/components/layout/not-found-redirect";

describe("not found redirect", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    replace.mockClear();
    window.history.replaceState({}, "", "/en/missing-page");
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns to the current locale homepage after three seconds", () => {
    render(<NotFoundRedirect />);

    act(() => {
      vi.advanceTimersByTime(2999);
    });
    expect(replace).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(replace).toHaveBeenCalledWith("/en");
  });

  it("uses the default Myanmar homepage when the URL has no supported locale", () => {
    window.history.replaceState({}, "", "/unknown/missing-page");
    render(<NotFoundRedirect />);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(replace).toHaveBeenCalledWith("/my");
  });
});
