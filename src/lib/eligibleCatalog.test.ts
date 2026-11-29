import { describe, expect, it, vi } from "vitest";
import { isRetailJewelry } from "./retailOffer";
import { isEligibleJewelry, loadEligibleCatalog, type CatalogProduct } from "./eligibleCatalog";
import { getCatalogStyles, matchesProductStyle, parseStyleValues } from "./discoveryStyles";

function piece(id: string, overrides: Partial<CatalogProduct["node"]> = {}): CatalogProduct {
  return { node: {
    id, title: id, handle: id, description: "", productType: "Ring.",
    availableForSale: true, priceRange: { minVariantPrice: { amount: "39.95", currencyCode: "USD" } },
    images: { edges: [] }, options: [],
    variants: { edges: [{ node: { id: id + "-v", title: "", price: { amount: "39.95", currencyCode: "USD" }, availableForSale: true, selectedOptions: [] } }] },
    ...overrides,
  } };
}
const page = (edges: CatalogProduct[], hasNextPage = false, endCursor: string | null = null) =>
  ({ data: { products: { edges, pageInfo: { hasNextPage, endCursor } } } });

describe("discovery eligibility", () => {
  it("accepts punctuation/casing, excludes unavailable pieces and non-jewelry", () => {
    expect(isEligibleJewelry(piece("a", { productType: "bracelet." }))).toBe(true);
    expect(isEligibleJewelry(piece("b", { productType: "Watch" }))).toBe(true);
    expect(isEligibleJewelry(piece("c", { availableForSale: false }))).toBe(false);
    expect(isEligibleJewelry(piece("d", { productType: "Sunglasses" }))).toBe(false);
    expect(isEligibleJewelry(piece("e", { productType: "Watch strap" }))).toBe(false);
    expect(isEligibleJewelry(piece("f", { productType: "Hair clip" }))).toBe(false);
  });
  it("uses the same jewelry scope as retail pricing, never style or item_type", () => {
    for (const productType of ["Earrings", "ring.", "bracelet.", "Watch", "bands.", "Bangle", "Chain", "Sunglasses", "Gift Card"]) {
      const product = piece(productType, { productType, metafields: [{ key: "item_type", value: "Necklace" }] });
      expect(isEligibleJewelry(product)).toBe(isRetailJewelry(product));
    }
  });
  it("uses product availability when the first variant is sold out", () => {
    const product = piece("a");
    product.node.variants.edges[0].node.availableForSale = false;
    expect(isEligibleJewelry(product)).toBe(true);
  });
});

describe("full catalog pagination", () => {
  it("keeps following cursors past 250 products and deduplicates IDs", async () => {
    const request = vi.fn()
      .mockResolvedValueOnce(page(Array.from({ length: 200 }, (_, i) => piece(String(i))), true, "p2"))
      .mockResolvedValueOnce(page(Array.from({ length: 200 }, (_, i) => piece(String(i + 199))), true, "p3"))
      .mockResolvedValueOnce(page([piece("399")]));
    const products = await loadEligibleCatalog({ request });
    expect(products).toHaveLength(400);
    expect(request.mock.calls.map(([, variables]) => variables.after)).toEqual([null, "p2", "p3"]);
  });
  it("does not return an empty/partial catalog after a later page fails", async () => {
    const request = vi.fn().mockResolvedValueOnce(page([piece("a")], true, "p2")).mockRejectedValueOnce(new Error("network unavailable"));
    await expect(loadEligibleCatalog({ request })).rejects.toThrow("network unavailable");
  });
  it("rejects incomplete responses and broken cursor loops", async () => {
    await expect(loadEligibleCatalog({ request: vi.fn().mockResolvedValue(undefined) })).rejects.toThrow("incomplete");
    const request = vi.fn().mockResolvedValue(page([piece("a")], true, "repeated"));
    await expect(loadEligibleCatalog({ request })).rejects.toThrow("could not finish");
    expect(request).toHaveBeenCalledTimes(2);
  });
  it("does not stop when the first page has no eligible pieces", async () => {
    const request = vi.fn().mockResolvedValueOnce(page([piece("sold", { availableForSale: false })], true, "p2")).mockResolvedValueOnce(page([piece("available")]));
    expect((await loadEligibleCatalog({ request })).map(({ node }) => node.id)).toEqual(["available"]);
  });
});

describe("real outfit styles", () => {
  it("normalizes lists, spacing, dashes and duplicate casing", () => {
    expect(parseStyleValues('[" Classic elegance ", "classic ELEGANCE", "Quiet–luxury"]')).toEqual(["classic ELEGANCE", "Quiet-luxury"]);
    expect(parseStyleValues("Classic elegance,  Modern simplicity")).toEqual(["Classic elegance", "Modern simplicity"]);
    expect(parseStyleValues(null)).toEqual([]);
  });
  it("matches outfit_style exactly without using silhouette or substrings", () => {
    const product = piece("a", { metafields: [{ key: "outfit_style", value: "Classic elegance, Quiet luxury" }, { key: "silhouette_category", value: "Statement glamour" }] });
    expect(matchesProductStyle(product, " CLASSIC  ELEGANCE ")).toBe(true);
    expect(matchesProductStyle(product, "Classic")).toBe(false);
    expect(matchesProductStyle(product, "Statement glamour")).toBe(false);
  });
  it("builds choices only from catalog values and counts a product once per style", () => {
    const products = [
      piece("a", { metafields: [{ key: "outfit_style", value: "Classic elegance, classic elegance" }] }),
      piece("b", { metafields: [{ key: "outfit_style", value: "CLASSIC ELEGANCE, Urban refined" }] }),
    ];
    expect(getCatalogStyles(products)).toEqual([
      { value: "classic elegance", label: "classic elegance", count: 2 },
      { value: "urban refined", label: "Urban refined", count: 1 },
    ]);
  });
});
