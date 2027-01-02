import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminGalleryPage from "@/app/[locale]/admin/(protected)/gallery/page";
import en from "@/../messages/en.json";
import { testContext } from "@/test/test-context";

const galleryMocks = vi.hoisted(() => ({
  getAdminGalleryAlbums: vi.fn(),
}));

vi.mock("@/features/gallery/queries/admin-gallery", () => galleryMocks);
vi.mock("@/features/gallery/actions", () => ({
  setGalleryStatusAction: vi.fn(),
}));

describe("admin gallery page", () => {
  beforeEach(() => {
    testContext.locale = "en";
    galleryMocks.getAdminGalleryAlbums.mockResolvedValue({
      albums: [
        {
          id: "6a80ed55-8e17-4cb0-b81e-d8d89872302f",
          title: "Community Moments",
          slug: "community-moments",
          categoryName: "School Activities",
          status: "PUBLISHED",
          _count: { images: 2 },
        },
      ],
      total: 1,
      pageSize: 20,
    });
  });

  it("renders album details and a locale-aware edit link", async () => {
    render(
      await AdminGalleryPage({
        searchParams: Promise.resolve({ page: "1" }),
      }),
    );

    expect(
      screen.getByRole("heading", { level: 1, name: en.Admin.gallery.title }),
    ).toBeInTheDocument();
    expect(screen.getByText("Community Moments")).toBeInTheDocument();
    expect(screen.getByText(/2 photos/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: `${en.Admin.gallery.edit}: Community Moments`,
      }),
    ).toHaveAttribute(
      "href",
      "/en/admin/gallery/6a80ed55-8e17-4cb0-b81e-d8d89872302f/edit",
    );
  });
});
