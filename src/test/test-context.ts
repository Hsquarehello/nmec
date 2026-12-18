type TestContext = {
  locale: "en" | "my";
  pathname: string;
};

declare global {
  var __publicPageTestContext: TestContext;
}

export const testContext: TestContext = {
  locale: "en",
  pathname: "/",
};

globalThis.__publicPageTestContext = testContext;
