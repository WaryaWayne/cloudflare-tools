import { resolveWorkerUrl } from "#/request-url.ts";
import { describe, expect, test } from "vitest";

describe("resolveWorkerUrl", () => {
  test("preserves Vite's configured base when forwarding to the Worker", () => {
    const url = resolveWorkerUrl(
      {
        originalUrl: "/example/pricing?plan=pro",
        url: "/pricing?plan=pro",
      },
      new URL("http://127.0.0.1:8787"),
    );

    expect(url.href).toBe("http://127.0.0.1:8787/example/pricing?plan=pro");
  });

  test("falls back to the current request URL when originalUrl is unavailable", () => {
    const url = resolveWorkerUrl({ url: "/pricing" }, "http://127.0.0.1:8787");

    expect(url.href).toBe("http://127.0.0.1:8787/pricing");
  });
});
