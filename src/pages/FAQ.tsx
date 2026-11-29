import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AccordionFAQ, type FAQItem } from "@/components/shared/AccordionFAQ";
import { AnimateIn } from "@/components/shared/AnimateIn";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { WavyDivider } from "@/components/craft/WavyDivider";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { TornPaperEdge } from "@/components/craft/TornPaperEdge";
import { WaxSeal } from "@/components/craft/WaxSeal";
import { StitchLineDivider } from "@/components/craft/StitchLineDivider";
import { DiamondChainBorder } from "@/components/craft/DiamondChainBorder";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { MarginNote } from "@/components/craft/MarginNote";
import { TagRedStamp } from "@/components/craft/TagRedStamp";

const categories: { label: string; sectionLabel: string; items: FAQItem[] }[] = [
  {
    "label": "Shopping with GEA",
    "sectionLabel": "The Model",
    "items": [
      {
        "question": "What is GEA?",
        "answer": "GEA is a jewelry shop for personal style and thoughtful gifts. Choose one piece or mix a fuller stack. Everything you buy is yours to keep."
      },
      {
        "question": "What are the current offers?",
        "answer": "1 piece is $39.95. Any 5 eligible pieces are $79.95 ($15.99 each). Any 10 eligible pieces are $119.95 (about $12 each)."
      },
      {
        "question": "Can I mix different pieces?",
        "answer": "Yes. Mix any eligible pieces in the 5- or 10-piece offer, including gifts and pieces for yourself."
      },
      {
        "question": "Do I need a subscription?",
        "answer": "No. Shop when you like; no membership or rental cycle is required."
      }
    ]
  },
  {
    "label": "Finding Your Pieces",
    "sectionLabel": "Style & Gifts",
    "items": [
      {
        "question": "I need a gift. Where do I begin?",
        "answer": "Start with Find Her Style in the gift edit. Look for the shapes, colors, and details she already loves."
      },
      {
        "question": "Can I build my own stack?",
        "answer": "Yes. Explore the stack edit and combine your favorite eligible pieces. You choose the combination."
      },
      {
        "question": "How do I check materials or sizing?",
        "answer": "Check the details for each piece. If something is unclear, contact our concierge before ordering."
      },
      {
        "question": "What if I have a sensitivity?",
        "answer": "Materials vary by piece. Contact us with the design you are considering and your specific question before buying."
      }
    ]
  },
  {
    "label": "Receiving Your Pieces",
    "sectionLabel": "Packaging & Delivery",
    "items": [
      {
        "question": "What packaging is included?",
        "answer": "Each piece comes in its own soft velvet pouch, with one GEA signature bag per order."
      },
      {
        "question": "What does shipping cost?",
        "answer": "Contact our concierge for current shipping costs and availability for your destination."
      },
      {
        "question": "When will my order arrive?",
        "answer": "Ask our concierge for current delivery estimates. Include your destination or existing order number."
      },
      {
        "question": "What if my package is lost or damaged?",
        "answer": "Contact us with your order number and any available photos so we can help you identify the next step."
      }
    ]
  },
  {
    "label": "Your Order",
    "sectionLabel": "Returns & Exchanges",
    "items": [
      {
        "question": "Can I return or exchange a piece?",
        "answer": "Ask our concierge for current return and exchange terms before ordering."
      },
      {
        "question": "How do I get help with an existing order?",
        "answer": "Contact our concierge with your order number, the piece involved, and a short description of what you need."
      },
      {
        "question": "Can I change my order?",
        "answer": "Contact us as soon as possible with your order details. The team can confirm what is possible at its current stage."
      }
    ]
  },
  {
    "label": "Looking After Your Pieces",
    "sectionLabel": "Care & Repairs",
    "items": [
      {
        "question": "How should I store my jewelry?",
        "answer": "Store each piece separately in its soft velvet pouch to help reduce rubbing and tangles."
      },
      {
        "question": "How should I clean a piece?",
        "answer": "Follow its specific care guidance and wipe gently with a soft, dry cloth. Ask us before using a treatment or cleaner."
      },
      {
        "question": "What if a piece needs repair?",
        "answer": "Send a photo and your order details to our concierge. Ask about current repair options, availability, and any costs."
      }
    ]
  },
  {
    "label": "Buying & Sharing",
    "sectionLabel": "Offers & Referrals",
    "items": [
      {
        "question": "Is the listed offer a recurring charge?",
        "answer": "No. The retail offers are one-time purchases of the pieces you choose."
      },
      {
        "question": "Can I buy gifts and pieces for myself together?",
        "answer": "Yes. Mix any eligible pieces to reach the 5- or 10-piece offer."
      },
      {
        "question": "Are referral rewards available?",
        "answer": "Contact our concierge for any current referral offers and their terms before sharing a code or expecting a reward."
      }
    ]
  },
  {
    "label": "The Next Chapter",
    "sectionLabel": "Notes from GEA",
    "items": [
      {
        "question": "What is The Next Chapter?",
        "answer": "The Next Chapter is GEA's space for styling ideas, jewelry rituals, and notes from the house."
      },
      {
        "question": "Does subscribing place an order?",
        "answer": "No. Signing up for GEA updates does not place a jewelry order."
      },
      {
        "question": "Where can I check a current promotion?",
        "answer": "Check the offer shown while shopping, and contact our concierge if you need its current terms clarified."
      }
    ]
  },
  {
    "label": "Our Point of View",
    "sectionLabel": "Quality Worth Keeping",
    "items": [
      {
        "question": "What does quality worth keeping mean?",
        "answer": "It is our approach to choosing jewelry: pieces with details you love, personal meaning, and a place in the way you dress."
      },
      {
        "question": "Where can I find sourcing information?",
        "answer": "Ask our concierge about the specific piece you are considering. Materials and sourcing information vary by design."
      },
      {
        "question": "How can I look after what I own?",
        "answer": "Follow the care guidance for each piece and store it separately between wears. Our concierge can help with questions about your specific design."
      }
    ]
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: categories.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  ),
};

const trustItems = ["Yours to Keep", "Mix Eligible Pieces", "Personal Gifts", "Soft Velvet Pouches"];

const MidPageCTA = ({
  heading,
  cta,
  href,
}: {
  heading: string;
  cta: string;
  href: string;
}) => (
  <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-6 md:px-12 lg:px-16">
    <AnimateIn variant="fadeUp" duration={0.5}>
      <div className="border border-border bg-card px-8 py-8 text-center">
        <h3 className="mb-4 font-serif text-lg">{heading}</h3>
        <Link to={href} className="btn-gea">
          {cta}
        </Link>
      </div>
    </AnimateIn>
  </section>
);

const CraftDivider = ({ index }: { index: number }) => {
  const variants = [
    <StitchLineDivider
      key="stitch"
      className="mx-auto mb-4 max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16"
    />,
    <DiamondChainBorder
      key="diamond"
      className="mx-auto mb-4 max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16"
    />,
    <WavyDivider
      key="wavy"
      className="mx-auto mb-4 max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16"
    />,
  ];

  return variants[index % variants.length];
};

const FAQ = () => {
  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="relative overflow-hidden bg-[hsl(28,22%,34%)]">
        <GrainOverlay opacity={0.05} />
        <div className="relative z-[1] mx-auto max-w-[1440px] px-5 py-20 text-center sm:px-6 md:px-12 md:py-28 lg:px-16">
          <WaxSeal size={40} className="mx-auto mb-4" />
          <AnimateIn variant="fadeIn" duration={0.6}>
            <p className="mb-6 font-sans text-[10px] uppercase tracking-[0.4em] text-[hsl(36,25%,78%)]">
              Questions & Trust
            </p>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.15} duration={0.6}>
            <h1 className="mb-4 font-serif text-4xl font-medium tracking-[-0.01em] text-[hsl(36,33%,93%)] md:text-5xl">
              Everything You Need to{" "}
              <ScribbleUnderline color="var(--brass)" delay={0.6}>
                Know
              </ScribbleUnderline>
            </h1>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.3} duration={0.6}>
            <p className="mx-auto mb-8 max-w-[500px] font-sans text-[13px] text-[hsl(36,20%,75%)]">
              A personal gift or a fuller stack? Start here for the offer, packaging, care, and help with your order.
            </p>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.45} duration={0.6}>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="font-sans text-[10px] uppercase tracking-[0.2em] text-[hsl(36,25%,78%)] md:text-[11px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      <TornPaperEdge className="mx-auto max-w-[1440px]" />

      {categories.map((category, idx) => (
        <div key={category.label}>
          <SectionHeading label={category.sectionLabel} heading={category.label} />
          <section className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-6 md:px-12 lg:px-16">
            <AnimateIn variant="fadeUp" duration={0.5}>
              <AccordionFAQ items={category.items} />
            </AnimateIn>
          </section>

          {idx === 1 && (
            <MidPageCTA
              heading="Want to see the pieces in motion?"
              cta="Build Your Stack"
              href="/browse?mode=stack"
            />
          )}

          {idx === 4 && (
            <MidPageCTA
              heading="Choosing something for her?"
              cta="Find Her Style"
              href="/browse?mode=gift"
            />
          )}

          {idx < categories.length - 1 && <CraftDivider index={idx} />}
        </div>
      ))}

      <div className="mx-auto hidden max-w-[1440px] px-5 pb-8 sm:px-6 md:block md:px-12 lg:px-16">
        <div className="ml-auto max-w-md">
          <MarginNote attribution="GEA Concierge">
            Can't find your answer? Send us a note and we'll route it to the right person.
          </MarginNote>
        </div>
      </div>

      <section className="relative overflow-hidden border-t border-border">
        <GrainOverlay opacity={0.03} />
        <div className="relative z-[1] mx-auto max-w-[1440px] px-5 py-16 text-center sm:px-6 md:px-12 md:py-24 lg:px-16">
          <TagRedStamp size={20} className="mx-auto mb-4" />
          <AnimateIn variant="fadeUp" duration={0.5}>
            <HandDrawnFrame strokeColor="hsl(var(--foreground))">
              <h2 className="mb-4 font-serif text-2xl font-medium uppercase tracking-[0.06em] md:text-3xl">
                Still Have Questions?
              </h2>
              <p className="mx-auto mb-4 max-w-[440px] font-sans text-[12px] text-muted-foreground">
                We believe in complete transparency. If your question is not answered here, reach out directly and we'll help with the next step.
              </p>
              <div className="mb-8 flex flex-wrap justify-center gap-3">
                {trustItems.map((item) => (
                  <span
                    key={item}
                    className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted-foreground md:text-[10px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <Link to="/contact" className="btn-gea">
                Contact Us
              </Link>
            </HandDrawnFrame>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default FAQ;
