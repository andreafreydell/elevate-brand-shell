import { storefrontApiRequest, type ShopifyProduct } from "@/lib/shopify";

export type CatalogProduct = ShopifyProduct & {
  node: ShopifyProduct["node"] & { availableForSale?: boolean };
};

// No verified collection-year field is available. Do not label or filter this
// catalog as "2026" until an authoritative field and values are confirmed.
export const CATALOG_ELIGIBILITY_CONFIG = {
  yearField: null,
  jewelryKinds: [
    "earring", "ear cuff", "necklace", "bracelet", "bangle", "cuff", "ring",
    "charm", "pendant", "anklet", "brooch", "watch", "chain", "jewelry", "jewellery",
  ],
} as const;

export function isEligibleJewelry(product: ShopifyProduct): boolean {
  return isEligibleCatalogProduct(product as CatalogProduct);
}

export function isEligibleCatalogProduct(product: CatalogProduct): boolean {
  const available = product.node.availableForSale ??
    product.node.variants.edges.some(({ node }) => node.availableForSale);
  if (!available) return false;

  const itemType = product.node.metafields?.find((field) => field?.key === "item_type")?.value ?? "";
  const kinds = `${product.node.productType ?? ""} ${itemType}`.toLowerCase();
  if (/\b(strap|gift card|membership|hair|sunglasses?)\b/.test(kinds)) return false;
  return CATALOG_ELIGIBILITY_CONFIG.jewelryKinds.some((kind) =>
    new RegExp(`\\b${kind}(?:s|es)?\\b`, "i").test(kinds),
  );
}

// Keep card data intact and ask for product-level availability: the first
// variant alone is not evidence that every variant is sold out.
export const DISCOVERY_PRODUCTS_QUERY = `
  query DiscoveryProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      pageInfo { hasNextPage endCursor }
      edges {
        node {
          id title handle productType tags availableForSale
          priceRange { minVariantPrice { amount currencyCode } }
          images(first: 3) { edges { node { url altText } } }
          variants(first: 1) {
            edges {
              node {
                id title sku availableForSale
                price { amount currencyCode }
              }
            }
          }
          metafields(identifiers: [
            { namespace: "custom", key: "silhouette_category" }
            { namespace: "custom", key: "stacking_role" }
            { namespace: "custom", key: "plating_color_primary" }
            { namespace: "custom", key: "other_predominant_color" }
            { namespace: "custom", key: "material_category" }
            { namespace: "custom", key: "occasions_possible" }
            { namespace: "custom", key: "outfit_style" }
            { namespace: "custom", key: "item_type" }
            { namespace: "custom", key: "hero_descriptor_phrase" }
          ]) { key value }
        }
      }
    }
  }
`;

type CatalogRequester = (
  query: string,
  variables: Record<string, unknown>,
) => Promise<unknown>;

interface CatalogResponse {
  errors?: Array<{ message: string }>;
  data?: {
    products?: {
      edges?: CatalogProduct[];
      pageInfo?: { hasNextPage: boolean; endCursor: string | null };
    };
  };
}

export async function loadEligibleCatalog({
  request = storefrontApiRequest,
  signal,
  isEligible = isEligibleCatalogProduct,
}: {
  request?: CatalogRequester;
  signal?: AbortSignal;
  isEligible?: (product: CatalogProduct) => boolean;
} = {}): Promise<CatalogProduct[]> {
  const products = new Map<string, CatalogProduct>();
  const cursors = new Set<string>();
  let after: string | null = null;

  do {
    signal?.throwIfAborted();
    const response = await request(DISCOVERY_PRODUCTS_QUERY, { first: 100, after }) as CatalogResponse | undefined;
    signal?.throwIfAborted();
    if (response?.errors?.length) {
      throw new Error(response.errors.map(({ message }) => message).join(", "));
    }
    const connection = response?.data?.products;
    if (!Array.isArray(connection?.edges) || typeof connection?.pageInfo?.hasNextPage !== "boolean") {
      throw new Error("The collection response is incomplete. Please try again.");
    }

    for (const product of connection.edges) {
      if (!product?.node?.id) throw new Error("The collection contains an incomplete piece.");
      products.set(product.node.id, product);
    }

    if (!connection.pageInfo.hasNextPage) break;
    const nextCursor = connection.pageInfo.endCursor;
    if (!nextCursor || cursors.has(nextCursor)) {
      throw new Error("The collection could not finish loading. Please try again.");
    }
    cursors.add(nextCursor);
    after = nextCursor;
  } while (true);

  return Array.from(products.values()).filter(isEligible);
}
