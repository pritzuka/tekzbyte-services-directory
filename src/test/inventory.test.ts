import { describe, expect, it } from "vitest";

import { categories } from "@/data/categories";
import { entries, entriesIn, namedEntries, namedIn, relatedTo, slugify } from "@/data/services";
import { enquiryText, whatsappLink } from "@/lib/contact";
import { filterEntries } from "@/lib/search";

describe("service inventory", () => {
  it("has 93 solutions in 12 categories with the agreed counts", () => {
    expect(categories.map((category) => entriesIn(category.id).length)).toEqual([
      8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 6, 7,
    ]);
    expect(entries).toHaveLength(93);
  });

  it("never lists a service twice", () => {
    const names = namedEntries.map((entry) => slugify(entry.service.name));
    expect(new Set(names).size).toBe(names.length);
  });

  it("includes the AI and creative services named in the brief", () => {
    const names = namedEntries.map((entry) => entry.service.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "AI Chatbot Development",
        "Custom AI Agents",
        "AI Voice Assistants",
        "Business Process Automation",
        "AI Workflow Automation",
        "Custom AI Tools",
        "AI API Integration",
        "Intelligent Virtual Assistants",
        "Logo Design",
        "Brand Identity Design",
        "Graphic Design",
        "UI/UX Design",
        "Social Media Creatives",
        "Poster & Banner Design",
        "Presentation Design",
        "Video & Motion Graphics",
      ]),
    );
  });

  it("only links to related services that exist", () => {
    for (const entry of namedEntries) {
      const expectedCount = entry.service.related?.length
        ? Math.min(entry.service.related.length, 3)
        : Math.min(namedIn(entry.category.id).length - 1, 3);
      expect(relatedTo(entry)).toHaveLength(expectedCount);
    }
  });
});

describe("search", () => {
  it("finds a service by name or keyword", () => {
    const names = (query: string) => filterEntries(query).map((entry) => entry.service?.name);
    expect(names("logo design")).toContain("Logo Design");
    expect(names("pitch deck")).toEqual(["Presentation Design"]);
    expect(names("zzz-nothing")).toEqual([]);
  });

  it("filters by category", () => {
    expect(filterEntries("", "wellness-lifestyle")).toHaveLength(6);
    expect(filterEntries("logo", "ai-automation")).toEqual([]);
  });
});

describe("enquiries", () => {
  it("go to the company WhatsApp number with the visitor's details", () => {
    const text = enquiryText({
      name: "Asha",
      email: "asha@example.com",
      service: "Logo Design",
      message: "I need a logo for my shop.",
    });
    const link = whatsappLink(text);

    expect(link.startsWith("https://wa.me/919447153907?text=")).toBe(true);
    expect(decodeURIComponent(link)).toContain("asha@example.com");
    expect(decodeURIComponent(link)).toContain("Logo Design");
  });
});
