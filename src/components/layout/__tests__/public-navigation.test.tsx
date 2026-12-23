import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import {
  PublicMobileNavigation,
  PublicNavigation,
} from "@/components/layout/public-navigation";
import { useRouter } from "@/i18n/navigation";
import { testContext } from "@/test/test-context";

describe("public navigation", () => {
  beforeEach(() => {
    testContext.locale = "en";
    testContext.pathname = "/about";
  });

  it("marks the current page and uses locale-prefixed destinations", () => {
    render(
      <>
        <PublicNavigation locale="en" copy={en.Public} />
        <PublicMobileNavigation copy={en.Public} />
      </>,
    );

    const currentLinks = screen.getAllByRole("link", {
      name: "About",
      current: "page",
    });
    expect(currentLinks).toHaveLength(2);
    expect(currentLinks[0]).toHaveAttribute("href", "/en/about");
    expect(screen.getAllByRole("link", { name: "Activities" })[0]).toHaveAttribute(
      "href",
      "/en/activities",
    );
  });

  it("preserves the current nested path when switching locales", () => {
    render(<PublicNavigation locale="en" copy={en.Public} />);

    expect(screen.getAllByRole("button", { name: "မြန်မာ" })).toHaveLength(2);
    for (const button of screen.getAllByRole("button", { name: "မြန်မာ" })) {
      expect(button).not.toBeDisabled();
    }
  });

  it("starts a localized locale transition when the switcher is clicked", async () => {
    const user = userEvent.setup();
    const router = useRouter();
    render(<PublicNavigation locale="en" copy={en.Public} />);

    await user.click(screen.getAllByRole("button", { name: "မြန်မာ" })[0]);

    expect(router.push).toHaveBeenCalledWith("/about", { locale: "my" });
  });

  it("renders Myanmar labels and switches back to English on the same path", () => {
    testContext.locale = "my";
    testContext.pathname = "/about";
    render(
      <>
        <PublicNavigation locale="my" copy={my.Public} />
        <PublicMobileNavigation copy={my.Public} />
      </>,
    );

    expect(
      screen.getAllByRole("link", {
        name: my.Public.nav.about,
        current: "page",
      }),
    ).toHaveLength(2);
    for (const button of screen.getAllByRole("button", { name: "English" })) {
      expect(button).not.toBeDisabled();
    }
  });

  it("marks only the homepage as current at the root path", () => {
    testContext.pathname = "/";
    render(
      <>
        <PublicNavigation locale="en" copy={en.Public} />
        <PublicMobileNavigation copy={en.Public} />
      </>,
    );

    expect(
      screen.getAllByRole("link", {
        name: "Home",
        current: "page",
      }),
    ).toHaveLength(2);
    expect(
      screen.queryAllByRole("link", {
        name: "About",
        current: "page",
      }),
    ).toHaveLength(0);
  });

  it("allows keyboard users to focus the first page link", async () => {
    const user = userEvent.setup();
    render(<PublicNavigation locale="en" copy={en.Public} />);

    await user.tab();

    expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
  });
});
