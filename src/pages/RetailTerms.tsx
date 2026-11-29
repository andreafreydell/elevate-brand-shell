import { Link } from "react-router-dom";
import {
  LegalDocument,
  LegalList,
  LegalParagraph,
  LegalSection,
} from "@/components/legal/LegalDocument";

const inlineLinkClassName =
  "underline underline-offset-4 transition-colors hover:text-foreground";

const RetailTerms = () => (
  <LegalDocument
    title="Retail Purchase Terms"
    seoTitle="Retail Purchase Terms - GEA"
    description="How GEA retail purchases work: ownership, eligible jewelry pricing, checkout charges, product details, and packaging."
    lastUpdated="November 2026"
    intro={
      <>
        <LegalParagraph>
          These terms describe one-time jewelry purchases from GEA, operated by
          AMBIENTE HOME LLC in Key Biscayne, Florida.
        </LegalParagraph>
        <LegalParagraph>
          Existing memberships have separate <Link to="/membership-terms" className={inlineLinkClassName}>membership terms</Link>.
        </LegalParagraph>
      </>
    }
  >
    <LegalSection number="1" title="Your Purchase">
      <LegalParagraph>
        Retail orders are one-time purchases. The pieces you buy are yours to keep;
        a retail purchase does not enroll you in a recurring membership or rental cycle.
      </LegalParagraph>
    </LegalSection>

    <LegalSection number="2" title="Eligible Jewelry & Pricing">
      <LegalParagraph>
        Mix your own selection of eligible jewelry. The price is based on the total
        number of eligible pieces in your order, rather than a fixed set:
      </LegalParagraph>
      <LegalList items={[
        "1–4 eligible pieces: $39.95 per piece.",
        "5–9 eligible pieces: $15.99 per piece — 5 pieces total $79.95.",
        "10 or more eligible pieces: $119.95 per ten pieces, applied proportionally to your eligible quantity, with the order total rounded to the nearest cent. For example, 10 pieces total $119.95 and 11 pieces total $131.95.",
      ]} />
      <LegalParagraph>
        These prices are in US dollars and apply to eligible jewelry. Review the
        products and pricing shown in your cart and at checkout before placing your order.
      </LegalParagraph>
    </LegalSection>

    <LegalSection number="3" title="Checkout & Charges">
      <LegalParagraph>
        Retail checkout is handled through Shopify and the payment provider shown
        at checkout. Your payable total, including any applicable taxes, shipping,
        and other charges, is shown at checkout before you place the order.
      </LegalParagraph>
      <LegalParagraph>
        Information about how we handle your personal data is available in our{" "}
        <Link to="/privacy" className={inlineLinkClassName}>Privacy Policy</Link>.
      </LegalParagraph>
    </LegalSection>

    <LegalSection number="4" title="Product Details & Packaging">
      <LegalParagraph>
        Refer to each product page for that piece&apos;s actual materials and product
        details. Materials and finishes vary by piece.
      </LegalParagraph>
      <LegalParagraph>
        Each piece comes in a soft velvet pouch. Each order includes one signature bag.
      </LegalParagraph>
    </LegalSection>

    <LegalSection number="5" title="Questions About Your Order" className="border-b border-border">
      <LegalParagraph>
        For questions about a product, order, return, or exchange, contact{" "}
        <a href="mailto:concierge@geagems.com" className={inlineLinkClassName}>concierge@geagems.com</a>
        {" "}or visit our <Link to="/contact" className={inlineLinkClassName}>contact page</Link>.
      </LegalParagraph>
    </LegalSection>
  </LegalDocument>
);

export default RetailTerms;
