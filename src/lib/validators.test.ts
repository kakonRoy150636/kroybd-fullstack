import { describe, it, expect } from "vitest";
import { slugify } from "./validators";

describe("slugify", () => {
  it("converts a title to a lowercase hyphen slug", () => {
    expect(slugify("Dev Portfolio Pro")).toBe("dev-portfolio-pro");
  });

  it("strips non-alphanumeric characters", () => {
    expect(slugify("Royal Wedding & Gold!!")).toBe("royal-wedding-gold");
  });

  it("trims leading/trailing dashes", () => {
    expect(slugify("  ---  ")).not.toMatch(/^-|-$/);
  });

  it("falls back to a timestamp slug for empty input", () => {
    const s = slugify("");
    expect(s.startsWith("template-")).toBe(true);
  });

  it("caps length at 60 chars", () => {
    const long = "a".repeat(200);
    expect(slugify(long).length).toBeLessThanOrEqual(60);
  });
});
