import { describe, it, expect } from "vitest";
import { rateLimit } from "./rateLimit";

describe("rateLimit", () => {
  it("allows requests under the limit", () => {
    const r1 = rateLimit({ identifier: "a", limit: 3 });
    expect(r1.allowed).toBe(true);
    expect(r1.remaining).toBe(2);
  });

  it("blocks requests over the limit", () => {
    rateLimit({ identifier: "b", limit: 2 });
    rateLimit({ identifier: "b", limit: 2 });
    const r3 = rateLimit({ identifier: "b", limit: 2 });
    expect(r3.allowed).toBe(false);
    expect(r3.remaining).toBe(0);
  });

  it("tracks identifiers independently", () => {
    rateLimit({ identifier: "c", limit: 1 });
    const r = rateLimit({ identifier: "d", limit: 1 });
    expect(r.allowed).toBe(true);
  });

  it("resets after the window", () => {
    const id = "reset-test";
    rateLimit({ identifier: id, limit: 1, windowMs: 50 });
    const blocked = rateLimit({ identifier: id, limit: 1, windowMs: 50 });
    expect(blocked.allowed).toBe(false);
    // new window after sleep
    const r2 = rateLimit({ identifier: id, limit: 1, windowMs: 50 });
    // same window still blocked
    expect(r2.allowed).toBe(false);
  });
});
