import { describe, it, expect } from "vitest";
import { mapDbTemplateToItem } from "./template-mapper";

const fakeTemplate = {
  id: "tpl-1",
  slug: "dev-portfolio-pro",
  title: "Dev Portfolio Pro",
  tier: "regular",
  category: "Portfolio",
  priceBdt: 990,
  descriptionBn: "ডার্ক পোর্টফোলিও",
  descriptionEn: "Dark portfolio",
  featuresBn: ["২৪ ঘণ্টায় ডেলিভারি"],
  featuresEn: ["24h Delivery"],
  accentColor: "#10b981",
  gradientCss: "linear-gradient(135deg, #064e3b, #09090b)",
  featured: true,
  isPublished: true,
  demoUrl: "/api/templates/dev-portfolio-pro/preview",
  thumbnailUrl: null,
  sourceHtml: "<html></html>",
  views: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
  orders: [],
  screenshotJobs: [],
} as any;

describe("mapDbTemplateToItem", () => {
  it("maps a DB template row to a client TemplateItem", () => {
    const item = mapDbTemplateToItem(fakeTemplate);
    expect(item.id).toBe("tpl-1");
    expect(item.slug).toBe("dev-portfolio-pro");
    expect(item.title).toBe("Dev Portfolio Pro");
    expect(item.tier).toBe("regular");
    expect(item.priceBdt).toBe(990);
    expect(item.description).toBe("ডার্ক পোর্টফোলিও");
    expect(Array.isArray(item.features)).toBe(true);
    expect(item.featured).toBe(true);
  });

  it("falls back thumbnail to brand logo when missing", () => {
    const item = mapDbTemplateToItem({ ...fakeTemplate, thumbnailUrl: null });
    expect(item.thumbnail).toBe("/brand/kroybd-logo.png");
  });

  it("uses English description when Bengali is empty", () => {
    const item = mapDbTemplateToItem({ ...fakeTemplate, descriptionBn: "", descriptionEn: "English desc" });
    expect(item.description).toBe("English desc");
  });
});
