import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import GalleryPage from "@/app/[locale]/(public)/gallery/page";
import GalleryAlbumPage from "@/app/[locale]/(public)/gallery/[slug]/page";
import PublicLayout from "@/app/[locale]/(public)/layout";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { testContext } from "@/test/test-context";

vi.mock("@/features/gallery/queries/public-gallery", () => ({
  getPublishedGalleryAlbums: vi.fn(async () => ({
    albums: [
      {
        id: "album-1",
        slug: "school-community-day",
        titleMy: "ကျောင်းအသိုင်းအဝိုင်းနေ့",
        titleEn: "School Community Day",
        coverImage: {
          secureUrl: "/images/hero.png",
          altTextMy: "ကျောင်းအသိုင်းအဝိုင်းနေ့",
          altTextEn: "School community day",
        },
        category: { nameMy: "ကျောင်းလှုပ်ရှားမှု", nameEn: "School Activities" },
        _count: { images: 2 },
      },
    ],
    total: 1,
    pageSize: 12,
  })),
  getPublishedGalleryAlbumBySlug: vi.fn(async (slug: string) =>
    slug === "school-community-day"
      ? {
          id: "album-1",
          slug,
          titleMy: "ကျောင်းအသိုင်းအဝိုင်းနေ့",
          titleEn: null,
          descriptionMy: "ကျောင်းအသိုင်းအဝိုင်း၏ အမှတ်တရများ",
          descriptionEn: null,
          coverImage: null,
          category: { nameMy: "ကျောင်းလှုပ်ရှားမှု", nameEn: null },
          images: [
            {
              id: "image-1",
              secureUrl: "/images/hero.png",
              altTextMy: "အခမ်းအနား",
              altTextEn: null,
              captionMy: "ကျောင်းအခမ်းအနား",
              captionEn: null,
              width: 1200,
              height: 800,
            },
            {
              id: "image-2",
              secureUrl: "/images/home-about.png",
              altTextMy: "ကျောင်းအဆောက်အအုံ",
              altTextEn: "School building",
              captionMy: "ကျောင်း၏အဆောက်အအုံ",
              captionEn: "The school building",
              width: 1200,
              height: 800,
            },
          ],
        }
      : null,
  ),
}));

async function renderWithLayout(children: React.ReactNode) {
  render(await PublicLayout({ children }));
}

describe("public Gallery pages", () => {
  beforeEach(() => {
    testContext.locale = "en";
  });

  it("renders a published album card with category, count, cover and detail link", async () => {
    const page = await GalleryPage({
      searchParams: Promise.resolve({ page: "1" }),
    });
    await renderWithLayout(page);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: en.Public.galleryPage.hero.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "School Community Day" }),
    ).toBeInTheDocument();
    expect(screen.getByText("School Activities")).toBeInTheDocument();
    expect(screen.getByText("2 photos")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "School community day" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "School Community Day" }),
    ).toHaveAttribute("href", "/en/gallery/school-community-day");
  });

  it("falls back to Myanmar album and caption content and keeps photos ordered", async () => {
    const page = await GalleryAlbumPage({
      params: Promise.resolve({ slug: "school-community-day" }),
    });
    await renderWithLayout(page);

    const main = within(screen.getByRole("main"));
    expect(
      main.getByRole("heading", { level: 1, name: "ကျောင်းအသိုင်းအဝိုင်းနေ့" }),
    ).toBeInTheDocument();
    expect(main.getByText("ကျောင်းအသိုင်းအဝိုင်း၏ အမှတ်တရများ")).toBeInTheDocument();
    expect(main.getByText("ကျောင်းအခမ်းအနား")).toBeInTheDocument();
    expect(main.getByText("The school building")).toBeInTheDocument();
    expect(
      main.getByRole("link", { name: "Open photo: အခမ်းအနား" }),
    ).toHaveAttribute("href", "/images/hero.png");

    const captions = main.getAllByRole("figure");
    expect(captions[0]).toHaveTextContent("ကျောင်းအခမ်းအနား");
    expect(captions[1]).toHaveTextContent("The school building");
  });

  it("renders Myanmar gallery labels and album titles", async () => {
    testContext.locale = "my";
    const page = await GalleryPage({
      searchParams: Promise.resolve({ page: "1" }),
    });
    await renderWithLayout(page);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: my.Public.galleryPage.hero.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "ကျောင်းအသိုင်းအဝိုင်းနေ့" }),
    ).toBeInTheDocument();
    expect(screen.getByText("ဓာတ်ပုံ 2 ပုံ")).toBeInTheDocument();
  });
});
