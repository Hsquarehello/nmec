import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdminMobileNavigation } from "@/components/layout/admin-mobile-navigation";
import { testContext } from "@/test/test-context";

describe("admin mobile navigation", () => {
  it("opens a locale-aware menu with all admin destinations", () => {
    testContext.locale = "en";
    render(
      <AdminMobileNavigation
        locale="en"
        title="Administration"
        dashboard="Dashboard"
        activities="Activities"
        categories="Categories"
        gallery="Gallery"
        viewPublicWebsite="View Public Website"
        logout="Sign out"
      />,
    );

    const menuButton = screen.getByRole("button", {
      name: "Administration",
    });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("navigation", { name: "Administration" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
      "href",
      "/en/admin/dashboard",
    );
    expect(screen.getByRole("link", { name: "Activities" })).toHaveAttribute(
      "href",
      "/en/admin/activities",
    );
    expect(screen.getByRole("link", { name: "Categories" })).toHaveAttribute(
      "href",
      "/en/admin/categories",
    );
    expect(screen.getByRole("link", { name: "Gallery" })).toHaveAttribute(
      "href",
      "/en/admin/gallery",
    );
    expect(
      screen.getByRole("link", { name: "View Public Website" }),
    ).toHaveAttribute("href", "/en");
  });
});
