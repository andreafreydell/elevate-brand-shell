export interface ShopifyWebhookLineItem {
  id: number | string;
  product_id?: number | string | null;
  variant_id?: number | string | null;
  sku?: string | null;
  title?: string;
  properties?: Array<{ name?: string; value?: string | number | boolean | null }>;
}

// Variants that must NEVER grab a rental serial, even if they somehow appear in
// inventory_units or carry a rental property:
//  - the three membership subscription variants (Seed / Blossom / Garden)
//  - the $6 "Extra Rental Item" fee line (not a physical unit)
//  - the two gift-with-purchase items
export const NON_RENTAL_VARIANT_IDS = new Set<string>([
  "48545833943140", // Seed membership
  "48630640345188", // Blossom membership
  "48545842724964", // Garden membership
  "48643543760996", // $6 Extra Rental Item (fee)
  "48466377703524", // gift item
  "48466377736292", // gift item
]);

/** Explicit retail lines must never create legacy rental reservations. */
export function isRetailLineItem(lineItem: ShopifyWebhookLineItem) {
  return Boolean(lineItem.properties?.some(property => property.name === "gea_purchase_mode" && property.value === "retail"));
}

export function isExcludedFromRental(lineItem: ShopifyWebhookLineItem) {
  if (isRetailLineItem(lineItem)) return true;
  const vid = lineItem.variant_id != null ? String(lineItem.variant_id) : null;
  return vid != null && NON_RENTAL_VARIANT_IDS.has(vid);
}

// Unmarked legacy lines are rentals when their variant exists in inventory_units
// and is not explicitly excluded. Explicit retail markers take precedence.
export function isRentalLineItem(
  lineItem: ShopifyWebhookLineItem,
  rentalVariantIds: Set<string>,
) {
  if (isExcludedFromRental(lineItem)) return false;
  const vid = lineItem.variant_id != null ? String(lineItem.variant_id) : null;
  return vid != null && rentalVariantIds.has(vid);
}
