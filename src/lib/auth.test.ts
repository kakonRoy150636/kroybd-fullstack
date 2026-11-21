import { describe, it, expect, vi } from "vitest";

vi.mock("next/headers", () => ({
  cookies: vi.fn(() => ({ get: vi.fn(() => undefined) })),
}));

vi.mock("next/server", () => ({
  NextResponse: {
    json: vi.fn((body: any, init?: any) => ({ body, init, ok: true })),
    cookies: vi.fn(() => ({ set: vi.fn(), get: vi.fn(() => undefined) })),
  },
}));

import { hashPassword, verifyPassword, signSessionToken, verifySessionToken } from "./auth";

describe("auth", () => {
  it("hashes and verifies a password correctly", () => {
    const hash = hashPassword("StrongPass!2026");
    expect(typeof hash).toBe("string");
    expect(hash.split(":").length).toBe(2);
    expect(verifyPassword("StrongPass!2026", hash)).toBe(true);
    expect(verifyPassword("WrongPass!2026", hash)).toBe(false);
  });

  it("rejects malformed stored hashes", () => {
    expect(verifyPassword("x", "not-a-hash")).toBe(false);
    expect(verifyPassword("x", "")).toBe(false);
  });

  it("signs and verifies a session token", () => {
    const token = signSessionToken({ userId: "u1", email: "a@b.com", name: "A", role: "SUPER_ADMIN" });
    const session = verifySessionToken(token);
    expect(session).not.toBeNull();
    expect(session?.email).toBe("a@b.com");
    expect(session?.role).toBe("SUPER_ADMIN");
  });

  it("rejects tampered tokens", () => {
    const token = signSessionToken({ userId: "u1", email: "a@b.com", name: "A", role: "SUPER_ADMIN" });
    const tampered = token.slice(0, -5) + "xxxxx";
    expect(verifySessionToken(tampered)).toBeNull();
    expect(verifySessionToken(undefined)).toBeNull();
    expect(verifySessionToken("not.a.token")).toBeNull();
  });
});
