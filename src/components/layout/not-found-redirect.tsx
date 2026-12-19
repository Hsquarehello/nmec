"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFoundRedirect() {
  const router = useRouter();

  useEffect(() => {
    const firstPathSegment = window.location.pathname.split("/")[1];
    const locale =
      firstPathSegment === "en" || firstPathSegment === "my"
        ? firstPathSegment
        : "my";
    const timeout = window.setTimeout(() => {
      router.replace(`/${locale}`);
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [router]);

  return null;
}
