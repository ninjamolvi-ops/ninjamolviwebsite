import { approach, faqs, governance, media, risks, steps, thesisCards, tiers } from "@/lib/content";

describe("content data", () => {
  it("has the expected number of items per section", () => {
    expect(thesisCards).toHaveLength(3);
    expect(approach).toHaveLength(5);
    expect(steps).toHaveLength(5);
    expect(governance).toHaveLength(6);
    expect(media).toHaveLength(3);
    expect(risks).toHaveLength(10);
    expect(faqs).toHaveLength(6);
    expect(tiers).toHaveLength(3);
  });

  it("highlights exactly one tier (Principal Partner)", () => {
    const featured = tiers.filter((t) => t.feat);
    expect(featured).toHaveLength(1);
    expect(featured[0].title).toBe("Principal Partner");
  });

  it("uses unique keys for lists that are rendered by key", () => {
    for (const list of [thesisCards.map((c) => c[0]), approach.map((a) => a[0]), faqs.map((f) => f[0]), risks, tiers.map((t) => t.title)]) {
      expect(new Set(list).size).toBe(list.length);
    }
  });

  it("links media cards to https URLs", () => {
    media.forEach(([, , , , href]) => expect(href).toMatch(/^https:\/\//));
  });
});
