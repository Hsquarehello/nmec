import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/[locale]/(public)/page";
import AboutPage from "@/app/[locale]/(public)/about/page";
import ContactPage from "@/app/[locale]/(public)/contact/page";
import PublicNotFound from "@/app/[locale]/(public)/not-found";
import PublicLayout from "@/app/[locale]/(public)/layout";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { testContext } from "@/test/test-context";

vi.mock("@/features/activities/queries/public-activities", () => ({
  getFeaturedPublishedActivities: vi.fn(async () => [
    {
      id: "featured-1",
      slug: "community-service-day",
      titleMy: "လူမှုဝန်ထမ်းနေ့",
      titleEn: "Community Service Day",
      summaryMy: "အသိုင်းအဝိုင်းဝန်ထမ်းလှုပ်ရှားမှု",
      summaryEn: "Community service activity",
      descriptionMy: "ကျောင်းသားနှင့် ဆရာတို့၏ ပူးပေါင်းလှုပ်ရှားမှု",
      descriptionEn: "Students and teachers work together",
      eventDate: new Date("2026-12-12T00:00:00Z"),
      coverImage: {
        secureUrl: "/images/hero.png",
        altTextMy: "လူမှုဝန်ထမ်းလှုပ်ရှားမှု",
        altTextEn: "Community service activity",
      },
    },
  ]),
  getLatestPublishedActivities: vi.fn(async () => [
    {
      id: "latest-1",
      slug: "community-service-day",
      titleMy: "လူမှုဝန်ထမ်းနေ့",
      titleEn: "Community Service Day",
      summaryMy: "အသိုင်းအဝိုင်းဝန်ထမ်းလှုပ်ရှားမှု",
      summaryEn: "Community service activity",
      descriptionMy: "ကျောင်းသားနှင့် ဆရာတို့၏ ပူးပေါင်းလှုပ်ရှားမှု",
      descriptionEn: "Students and teachers work together",
      eventDate: new Date("2026-12-12T00:00:00Z"),
      coverImage: null,
    },
  ]),
}));

vi.mock("@/features/gallery/queries/public-gallery", () => ({
  getPublishedGalleryPreview: vi.fn(async () => [
    {
      id: "album-1",
      slug: "community-moments",
      titleMy: "အသိုင်းအဝိုင်းအမှတ်တရ",
      titleEn: "Community Moments",
      coverImage: {
        secureUrl: "/images/hero.png",
        altTextMy: "အသိုင်းအဝိုင်းအမှတ်တရ",
        altTextEn: "Community moments",
      },
      images: [],
    },
  ]),
}));

async function renderPublicPage(page: () => Promise<React.ReactNode>) {
  const children = await page();
  render(await PublicLayout({ children }));
}

describe("public home page", () => {
  beforeEach(() => {
    testContext.locale = "en";
  });

  it("renders the homepage sections, featured content, and primary links", async () => {
    await renderPublicPage(HomePage);

    expect(
      within(screen.getByRole("main")).getAllByRole("heading", { level: 1 }),
    ).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: en.Public.brand,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.Public.about.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.Public.featured.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.Public.latest.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.Public.gallery.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.Public.contact.title }),
    ).toBeInTheDocument();

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(1);
    for (const article of articles) {
      expect(
        within(article).getByRole("heading", { level: 3 }),
      ).toBeInTheDocument();
    }
    expect(
      screen.getByRole("link", { name: /About Our School/ }),
    ).toHaveAttribute("href", "/en/about");
    expect(
      screen.getByRole("link", { name: /Explore Activities/ }),
    ).toHaveAttribute("href", "/en/activities");
    expect(
      screen.getByRole("link", { name: /Contact Us/ }),
    ).toHaveAttribute("href", "/en/contact");
  });

  it("provides descriptive text alternatives and responsive image sizes", async () => {
    await renderPublicPage(HomePage);

    expect(
      screen.getByRole("img", {
        name: en.Public.hero.imageAlt,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: en.Public.about.imageAlt,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Community service activity",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Community moments",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("img").length).toBeGreaterThanOrEqual(4);

    const responsiveImage = screen.getByRole("img", {
      name: en.Public.about.imageAlt,
    });
    expect(responsiveImage).toHaveAttribute(
      "sizes",
      expect.stringContaining("(max-width: 1023px)"),
    );
    expect(responsiveImage).toHaveAttribute(
      "sizes",
      expect.stringContaining("(max-width: 1279px)"),
    );
  });

  it("localizes homepage UI copy and footer content in Myanmar", async () => {
    testContext.locale = "my";
    await renderPublicPage(HomePage);

    expect(screen.getByText(my.Public.hero.description)).toBeInTheDocument();
    expect(screen.getByText(my.Public.about.description)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: my.Public.featured.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(my.Public.latest.description)).toBeInTheDocument();
    expect(screen.getByText(my.Public.gallery.title)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: my.Public.contact.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("contentinfo"),
    ).toHaveTextContent(my.Public.footer.contact);
  });
});

describe("public About page", () => {
  beforeEach(() => {
    testContext.locale = "en";
  });

  it("renders each requested About section with school-content placeholders", async () => {
    await renderPublicPage(AboutPage);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: en.Public.aboutPage.hero.title,
      }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("main")).getAllByRole("heading", { level: 1 }),
    ).toHaveLength(1);

    for (const section of [
      en.Public.aboutPage.history,
      en.Public.aboutPage.purpose,
      en.Public.aboutPage.leadership,
      en.Public.aboutPage.approach,
      en.Public.aboutPage.strengths,
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name: section.title }),
      ).toBeInTheDocument();
    }

    expect(
      screen.getByRole("heading", {
        level: 3,
        name: en.Public.aboutPage.purpose.mission.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: en.Public.aboutPage.purpose.vision.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 3, name: "TBD" }),
    ).toHaveLength(1);
    const leadershipImage = screen.getByRole("img", {
      name: en.Public.aboutPage.leadership.profile.imageAlt,
    });
    const leadershipName = screen.getByRole("heading", {
      level: 3,
      name: "TBD",
    });
    expect(leadershipImage).toBeInTheDocument();
    expect(
      leadershipImage.compareDocumentPosition(leadershipName) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getAllByText("TBD").length).toBeGreaterThanOrEqual(2);
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: en.Public.aboutPage.strengths.school.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: en.Public.aboutPage.strengths.facilities.title,
      }),
    ).toBeInTheDocument();

    const main = within(screen.getByRole("main"));
    for (const description of [
      en.Public.aboutPage.history.description,
      en.Public.aboutPage.purpose.mission.description,
      en.Public.aboutPage.purpose.vision.description,
      en.Public.aboutPage.approach.description,
      en.Public.aboutPage.strengths.school.description,
      en.Public.aboutPage.strengths.facilities.description,
    ]) {
      expect(main.getByText(description)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("img", {
        name: en.Public.aboutPage.history.imageAlt,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: en.Public.aboutPage.approach.imageAlt,
      }),
    ).toBeInTheDocument();
    expect(
      main.getByRole("link", { name: /Contact Us/ }),
    ).toHaveAttribute("href", "/en/contact");
  });

  it("renders Myanmar About copy and meaningful image alternatives", async () => {
    testContext.locale = "my";
    await renderPublicPage(AboutPage);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: my.Public.aboutPage.hero.title,
      }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("main")).getAllByRole("heading", { level: 1 }),
    ).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: my.Public.aboutPage.history.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: my.Public.aboutPage.leadership.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 3, name: "TBD" }),
    ).toHaveLength(1);
    expect(
      screen.getByRole("img", {
        name: my.Public.aboutPage.leadership.profile.imageAlt,
      }),
    ).toBeInTheDocument();
    for (const description of [
      my.Public.aboutPage.history.description,
      my.Public.aboutPage.purpose.mission.description,
      my.Public.aboutPage.purpose.vision.description,
      my.Public.aboutPage.approach.description,
      my.Public.aboutPage.strengths.school.description,
      my.Public.aboutPage.strengths.facilities.description,
    ]) {
      expect(screen.getByText(description)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("img", {
        name: my.Public.aboutPage.history.imageAlt,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: my.Public.aboutPage.approach.imageAlt,
      }),
    ).toBeInTheDocument();
  });
});

describe("public Contact page", () => {
  beforeEach(() => {
    testContext.locale = "en";
  });

  it("renders contact details, the supplied map, and an external directions link", async () => {
    await renderPublicPage(ContactPage);

    const main = within(screen.getByRole("main"));
    expect(
      main.getByRole("heading", {
        level: 1,
        name: en.Public.contactPage.hero.title,
      }),
    ).toBeInTheDocument();
    expect(
      main.getByText(en.Public.contactPage.hero.description),
    ).toBeInTheDocument();
    const contactDetails = within(main.getByRole("group"));
    for (const label of [
      en.Public.footer.address,
      en.Public.footer.phone,
      en.Public.footer.email,
    ]) {
      expect(contactDetails.getByText(label)).toBeInTheDocument();
    }

    const map = main.getByTitle(en.Public.contactPage.mapTitle);
    expect(map).toHaveAttribute("loading", "lazy");
    expect(map).toHaveAttribute(
      "src",
      expect.stringContaining("www.google.com/maps/embed"),
    );
    expect(map).toHaveAttribute(
      "referrerpolicy",
      "strict-origin-when-cross-origin",
    );

    const directionsLink = main.getByRole("link", {
      name: en.Public.contactPage.openMap,
    });
    expect(directionsLink).toHaveAttribute(
      "href",
      "https://www.google.com/maps?q=23.632266535967354,96.14293778841171",
    );
    expect(directionsLink).toHaveAttribute("target", "_blank");
    expect(directionsLink).toHaveAttribute("rel", "noreferrer");
    expect(contactDetails.getAllByText(en.Public.footer.pending)).toHaveLength(3);
  });

  it("renders Myanmar labels and map title", async () => {
    testContext.locale = "my";
    await renderPublicPage(ContactPage);

    const main = within(screen.getByRole("main"));
    expect(
      main.getByRole("heading", {
        level: 1,
        name: my.Public.contactPage.hero.title,
      }),
    ).toBeInTheDocument();
    expect(
      main.getByRole("heading", {
        level: 2,
        name: my.Public.footer.contact,
      }),
    ).toBeInTheDocument();
    expect(main.getByTitle(my.Public.contactPage.mapTitle)).toBeInTheDocument();
    expect(
      main.getByRole("link", { name: my.Public.contactPage.openMap }),
    ).toHaveAttribute(
      "href",
      "https://www.google.com/maps?q=23.632266535967354,96.14293778841171",
    );
    expect(
      within(main.getByRole("group")).getAllByText(my.Public.footer.pending),
    ).toHaveLength(3);
  });
});

describe("public not-found page", () => {
  beforeEach(() => {
    testContext.locale = "en";
  });

  it("shows English recovery links within the public site layout", async () => {
    await renderPublicPage(PublicNotFound);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: en.Public.notFound.title,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(en.Public.notFound.description)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: en.Public.notFound.home }),
    ).toHaveAttribute("href", "/en");
    expect(
      screen.getByRole("link", { name: en.Public.notFound.activities }),
    ).toHaveAttribute("href", "/en/activities");
  });

  it("shows Myanmar recovery links within the public site layout", async () => {
    testContext.locale = "my";
    await renderPublicPage(PublicNotFound);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: my.Public.notFound.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: my.Public.notFound.home }),
    ).toHaveAttribute("href", "/my");
    expect(
      screen.getByRole("link", { name: my.Public.notFound.activities }),
    ).toHaveAttribute("href", "/my/activities");
  });
});

describe("public page translations", () => {
  it("keeps English and Myanmar homepage and About keys aligned", () => {
    const flattenKeys = (value: object, prefix = ""): string[] =>
      Object.entries(value).flatMap(([key, child]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return child !== null && typeof child === "object"
          ? flattenKeys(child, path)
          : [path];
      });

    expect(flattenKeys(en.Public).sort()).toEqual(flattenKeys(my.Public).sort());
    expect(flattenKeys(en.Admin.activities).sort()).toEqual(
      flattenKeys(my.Admin.activities).sort(),
    );
    expect(flattenKeys(en.Admin.categories).sort()).toEqual(
      flattenKeys(my.Admin.categories).sort(),
    );
    expect(flattenKeys(en.Admin.gallery).sort()).toEqual(
      flattenKeys(my.Admin.gallery).sort(),
    );
  });
});
