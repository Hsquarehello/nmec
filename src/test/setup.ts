import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";

vi.mock("next/root-params", () => ({
  locale: () => Promise.resolve(globalThis.__publicPageTestContext.locale),
}));

vi.mock("next/image", async () => {
  const { createElement } = await import("react");

  return {
    default: (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      priority?: boolean;
      },
    ) => {
      const imageProps = { ...props };
      delete imageProps.fill;
      delete imageProps.priority;

      return createElement("img", imageProps);
    },
  };
});

vi.mock("@/i18n/navigation", async () => {
  const { createElement } = await import("react");
  const router = {
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  };

  return {
    Link: ({
      children,
      href,
      locale,
      ...props
    }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
      locale?: "en" | "my";
    }) => {
      const targetLocale =
        locale ?? globalThis.__publicPageTestContext.locale;
      const path = href === "/" ? "" : href;
      return createElement("a", {
        ...props,
        href: `/${targetLocale}${path}`,
      }, children);
    },
    usePathname: () => globalThis.__publicPageTestContext.pathname,
    useRouter: () => router,
  };
});

vi.mock("motion/react", async () => {
  const { createElement } = await import("react");
  const motion = new Proxy(
    {},
    {
      get: (_target, tag) => {
        if (typeof tag !== "string") {
          return undefined;
        }

        return (props: React.HTMLAttributes<HTMLElement> & {
          initial?: unknown;
          transition?: unknown;
          viewport?: unknown;
          whileInView?: unknown;
        }) => {
          const elementProps = { ...props };
          delete elementProps.initial;
          delete elementProps.transition;
          delete elementProps.viewport;
          delete elementProps.whileInView;

          return createElement(tag, elementProps);
        };
      },
    },
  );

  return {
    motion,
    useReducedMotion: () => true,
  };
});

vi.mock("@/components/layout/public-reveal", async () => {
  const { createElement } = await import("react");

  return {
    PublicReveal: ({
      children,
      className,
    }: React.PropsWithChildren<{ className?: string }>) =>
      createElement("div", { className }, children),
  };
});

afterEach(() => {
  cleanup();
});
