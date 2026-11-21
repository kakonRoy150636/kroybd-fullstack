import { describe, expect, it } from "vitest";
import { formatPrice, getLocalizedTemplate, INITIAL_TEMPLATES } from "./templates";

describe("template localization", () => {
  const template = INITIAL_TEMPLATES[0];

  it("uses English template content when English is selected", () => {
    const localized = getLocalizedTemplate(template, "en");

    expect(localized.title).toBe("Developer Portfolio Pro");
    expect(localized.description).toBe("A clean dark-mode portfolio template for freelancers and developers.");
    expect(localized.features[0]).toBe("24-hour delivery");
  });

  it("preserves Bangla template content when Bangla is selected", () => {
    const localized = getLocalizedTemplate(template, "bn");

    expect(localized.title).toBe(template.title);
    expect(localized.description).toBe(template.description);
    expect(localized.features[0]).toBe(template.features[0]);
  });

  it("formats prices using the selected locale", () => {
    expect(formatPrice(1990, "en")).toBe("৳1,990");
    expect(formatPrice(1990, "bn")).toBe("৳১,৯৯০");
  });
});
