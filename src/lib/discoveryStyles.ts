import { type ShopifyProduct } from "@/lib/shopify";

export function cleanStyleValue(value: string): string {
  return value.normalize("NFKC").replace(/[\u2010-\u2015]/g, "-").replace(/\s+/g, " ").trim();
}

export function normalizeStyleValue(value: string): string {
  return cleanStyleValue(value).toLocaleLowerCase("en-US");
}

export function parseStyleValues(value: string | null | undefined): string[] {
  if (!value?.trim()) return [];
  let parts: unknown[] = value.split(",");
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) parts = parsed;
    else if (typeof parsed === "string") parts = parsed.split(",");
  } catch {
    // Existing catalog text fields use comma-separated values.
  }
  const values = new Map<string, string>();
  for (const part of parts) {
    if (typeof part !== "string") continue;
    const label = cleanStyleValue(part);
    if (label) values.set(normalizeStyleValue(label), label);
  }
  return Array.from(values.values());
}

export function getProductStyles(product: ShopifyProduct): string[] {
  return parseStyleValues(product.node.metafields?.find((field) => field?.key === "outfit_style")?.value);
}

export function matchesProductStyle(product: ShopifyProduct, style: string): boolean {
  return !style || getProductStyles(product).some((value) => normalizeStyleValue(value) === normalizeStyleValue(style));
}

export function getCatalogStyles(products: ShopifyProduct[]): Array<{ value: string; label: string; count: number }> {
  const styles = new Map<string, { value: string; label: string; count: number }>();
  for (const product of products) {
    for (const label of getProductStyles(product)) {
      const value = normalizeStyleValue(label);
      const existing = styles.get(value);
      if (existing) existing.count++;
      else styles.set(value, { value, label, count: 1 });
    }
  }
  return Array.from(styles.values()).sort((left, right) => left.label.localeCompare(right.label));
}
