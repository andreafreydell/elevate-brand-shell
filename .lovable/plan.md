# GEA retail pivot: what I can reach right now (read-only check)

Nothing was written, deployed, changed or published while checking this.

## What I found
- **Store**: confirmed as 1iggem-wc.myshopify.com.
- **My built-in Shopify tools**: the store token has **expired** (`list_price_rules` failed: "Online access token expired"). Until the Shopify account is reconnected in chat, I can't read price rules, discount codes or products through these tools.
- **The backend's own Shopify app ("GEA Rental Backend")**: its login keys are stored (client ID and secret, the webhook secret, the store domain). Backend functions get a fresh 24-hour token from them on demand. Scopes known to be granted: orders, customers, returns, fulfillments, webhooks, plus writing price rules (GEAPILOT was created in Round 4). **Not checked yet**: `read_discounts`/`write_discounts` for automatic discounts, and whether Functions can be deployed.
- **Shopify Functions**: the project has no `extensions/` folder and no Shopify CLI setup. **I can't deploy a Shopify Function from here.** Functions have to be built and released from the founder's Shopify Partner/Dev Dashboard app using Shopify CLI. An automatic discount that uses an *existing* released Function (or a basic native automatic discount) can be created through the Admin API, as long as the app has `write_discounts`.
- **Backend functions**: I can deploy the existing functions (shopify-order-paid, gea-open-cycle, and the others) in project nwgndnochdbpjijhnbgq directly.
- **Current leakage risk** (from the code): `gea_cycle_open` is a customer tag that feeds a customer-segment automatic discount set up in Shopify admin. While a member has that tag, the discount applies to every eligible product in their cart, retail lines included. `shopify-order-paid` removes the tag once the order is paid. It finds rental lines by variant ID in `inventory_units`, so retail lines on the same variants **would currently reserve serials**. Nothing in the backend reads `gea_purchase_mode` yet.
- **Leftover temporary secrets** that can be deleted later: ADMIN_LINK_TMP, GEA_TMP_LINK_KEY, R4_DISCOUNT_TMP, WEBHOOK_ADMIN_TMP, REGISTER_WEBHOOKS_KEY.
- **Live active discount rules**: **not readable right now** because of the expired token above. Known from earlier work: GEAPILOT (100% off the Rental collection 320845938788, once per customer) and the `gea_cycle_open` segment automatic discount.

## What has to happen before going live
1. Reconnect the Shopify account in chat so I can list the live discounts, both price rules and automatic ones.
2. Have a **one-off read-only helper approved**. It would check the backend app's granted scopes, list automatic discounts and their Function IDs, then be deleted. (Creating it counts as a deploy, so I need a yes first.)
3. The tiered pricing needs a released Shopify Function: $39.95 each for 1–4, $15.99 each for 5–9, and round(q*11995/10) cents total for 10+. Native discounts can't produce "total = q*1199.5" exactly. This needs a Product Discount Function or Cart Transform built with Shopify CLI in the founder's Dev Dashboard app, and `write_discounts` granted.
4. Backend change, after approval: in `shopify-order-paid`, skip reservation and membership enrollment for any line with property `gea_purchase_mode=retail`. Earned legacy entitlements stay the same.
5. Keep the legacy discount away from retail: limit the `gea_cycle_open` automatic discount so it skips lines marked retail (via the Function), or point it at a rental-only collection that contains no retail variants.

## Open questions
- Will retail use the same products/variants as rentals, or separate retail variants? That decides whether a separate collection alone can stop the leak.
