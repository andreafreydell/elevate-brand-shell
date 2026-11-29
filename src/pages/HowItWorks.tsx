import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { BloomDivider } from "@/components/craft/BloomDivider";
import { StepBlock } from "@/components/shared/StepBlock";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { OfferUnit } from "@/components/membership/OfferUnit";
import { AccordionFAQ, type FAQItem } from "@/components/shared/AccordionFAQ";
import { MobileCarousel } from "@/components/shared/MobileCarousel";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { CircleEmphasis } from "@/components/craft/CircleEmphasis";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { WavyDivider } from "@/components/craft/WavyDivider";
import { MarginNote } from "@/components/craft/MarginNote";
import { ScriptNumber } from "@/components/craft/ScriptNumber";
import { TornPaperEdge } from "@/components/craft/TornPaperEdge";
import { DiamondChainBorder } from "@/components/craft/DiamondChainBorder";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { TagRedStamp } from "@/components/craft/TagRedStamp";
import { SketchyBorderCard } from "@/components/craft/SketchyBorderCard";
import { StitchLineDivider } from "@/components/craft/StitchLineDivider";
import { WashiTapeNote } from "@/components/craft/WashiTapeNote";
import { HandDrawnRect } from "@/components/craft/HandDrawnRect";
import { MarkerCircle } from "@/components/craft/MarkerCircle";
import { OrganicBlobTag } from "@/components/craft/OrganicBlobTag";
import { DotGridTexture } from "@/components/craft/DotGridTexture";
import { WaxSeal } from "@/components/craft/WaxSeal";
import {
  Hand,
  Package,
  Sparkles,
  RefreshCw,
  Shield,
  Wrench,
  Truck,
  Gem,
  Ban,
  Heart,
} from "lucide-react";

const trustStandards = [
  {
    "icon": Shield,
    "title": "Yours to Keep",
    "text": "Buy the pieces you love and make them part of your everyday. No subscription is needed."
  },
  {
    "icon": Wrench,
    "title": "Mix Your Pieces",
    "text": "Any eligible pieces can make up your 5- or 10-piece offer. Build your own combination."
  },
  {
    "icon": Truck,
    "title": "Soft Velvet Pouches",
    "text": "Each piece has its own soft velvet pouch, with one GEA signature bag per order."
  },
  {
    "icon": Gem,
    "title": "Quality Worth Keeping",
    "text": "Choose the details you love. Ask us for material or care information for a specific piece."
  },
  {
    "icon": Ban,
    "title": "Here to Help",
    "text": "For current shipping, return, exchange, or repair details, contact our concierge."
  }
];

const faqItems: FAQItem[] = [
  {
    "question": "What does GEA cost?",
    "answer": "Choose 1 piece for $39.95, any 5 eligible pieces for $79.95 ($15.99 each), or any 10 for $119.95 (about $12 each)."
  },
  {
    "question": "Can I mix different pieces?",
    "answer": "Yes. Mix any eligible pieces to create your own stack, choose gifts, or do a little of both."
  },
  {
    "question": "Do I need a subscription?",
    "answer": "No. GEA is a jewelry shop. The pieces you buy are yours to keep."
  },
  {
    "question": "I need a gift. Where do I start?",
    "answer": "Start with Find Her Style in our gift edit. Think about the shapes, colors, and pieces she already reaches for."
  },
  {
    "question": "What is included in the packaging?",
    "answer": "Each piece comes in its own soft velvet pouch. Each order includes one GEA signature bag."
  },
  {
    "question": "When will my order arrive?",
    "answer": "Contact our concierge for current shipping availability, costs, and delivery estimates for your destination."
  },
  {
    "question": "Can I return or exchange a piece?",
    "answer": "Contact our concierge for current return and exchange terms before ordering. For an existing order, include your order details."
  },
  {
    "question": "What if a piece needs repair?",
    "answer": "Send our concierge a photo and your order details. Ask about current repair options, availability, and costs."
  },
  {
    "question": "How do I care for my jewelry?",
    "answer": "Follow the guidance for your specific piece, wipe gently with a soft dry cloth, and store pieces separately in their pouches."
  },
  {
    "question": "What materials are used?",
    "answer": "Materials vary by piece. Check the product details and contact us before buying if you need clarification or have a sensitivity."
  }
];

const HowItWorks = () => {
  useIsMobile();

  return (
    <PageLayout>
      <PageHero
        label="The Process ✿"
        script="five steps to make it yours ✿"
        headline={
          <>
            <ScribbleUnderline>Effortless</ScribbleUnderline> by
            <br />
            Design
          </>
        }
        subtitle="A personal gift. A fuller stack. Choose the pieces you love, with quality worth keeping and room to make them your own."
        heroMobileCompact
      />

      <TornPaperEdge className="mx-auto max-w-[1440px]" />

      <div id="tiers">
        <SectionHeading
          label="Choose Your Pieces ✿"
          heading="A Little. Or a Little More."
          script="mix any eligible pieces — every one is yours ✿"
          className="section-heading-your-level"
        />
      </div>
      <section className="mx-auto max-w-[1440px] px-5 pb-8 sm:px-6 md:px-12 lg:px-16">
        <div className="mb-8 hidden justify-center md:flex">
          <HandDrawnRect className="max-w-md">
            <p className="text-center font-sans text-[12px] leading-relaxed text-muted-foreground">
              A fuller stack without the big price tag. Mix any eligible pieces for the offer that suits you.
            </p>
          </HandDrawnRect>
        </div>
        <OfferUnit variant="full" />
      </section>

      <WavyDivider
        variant="double"
        className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16"
      />

      <SectionHeading
        label="How It Works ✿"
        heading="Choose. Mix. Receive. Wear. Keep."
        script="five little steps, all your own ✿"
        headingMobile
        className="section-heading-how-it-works"
        labelClassName="section-heading-how-it-works-label"
      />
      <section className="how-it-works-section-mobile mx-auto max-w-[1440px] px-5 pb-16 sm:px-6 md:px-12 lg:px-16">
        <div className="flex w-full flex-col gap-2 md:items-stretch [&>*]:md:h-auto [&>*]:md:min-w-0 [&>*]:md:basis-0 [&>*]:md:flex-1 md:flex-row">
          <StepBlock
            number="01"
            title="Choose"
            description="Start with a personal gift or a piece for yourself. Browse the edit that fits your moment."
            icon={Hand}
          />
          <StepBlock
            number="02"
            title="Mix"
            description="Choose 1 for $39.95, any 5 eligible pieces for $79.95, or any 10 for $119.95. Mix gifts and pieces for yourself."
            icon={Package}
          />
          <StepBlock
            number="03"
            title="Receive"
            description="Every piece has its own soft velvet pouch, with one GEA signature bag per order. Ask us for current delivery details."
            icon={Sparkles}
          />
          <StepBlock
            number="04"
            title="Wear"
            description="Try your new combination for the meeting, dinner, the weekend, or an ordinary day that deserves a little something."
            icon={Heart}
          />
          <StepBlock
            number="05"
            title="Keep"
            description="Every piece you buy is yours. Wear it your way, care for it between wears, and make it part of your collection."
            icon={RefreshCw}
          />
        </div>
      </section>

      <DiamondChainBorder className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16" />

      <section className="mx-auto hidden max-w-[1440px] px-5 pb-16 sm:px-6 md:block md:px-12 lg:px-16">
        <MobileCarousel desktopClassName="grid-cols-2 gap-[2px]" cardWidth="min-w-[80vw]">
          <div className="step-detail-card-mobile relative h-full overflow-hidden border border-border bg-card p-8">
            <GrainOverlay opacity={0.03} />
            <OrganicBlobTag variant="classic" className="mb-4">
              Keep What You Love
            </OrganicBlobTag>
            <h3 className="step-detail-title relative z-[1] mb-4 font-serif text-xl font-semibold tracking-[0.02em] md:text-2xl">
              Keep Your{" "}
              <CircleEmphasis color="var(--tag-red)">Favorite</CircleEmphasis>
            </h3>
            <p className="step-detail-description relative z-[1] font-sans text-[12px] leading-relaxed text-muted-foreground">
              One piece is $39.95. A 5-piece offer is $79.95 — $15.99 each. Choose 10 for $119.95 — about $12 each. Mix any eligible pieces into a combination that feels like you.
            </p>
          </div>
          <div className="step-detail-card-mobile relative h-full overflow-hidden border border-border bg-card p-8">
            <GrainOverlay opacity={0.03} />
            <OrganicBlobTag variant="coastal" className="mb-4">
              A Little Ceremony
            </OrganicBlobTag>
            <h3 className="step-detail-title relative z-[1] mb-4 font-serif text-xl font-semibold tracking-[0.02em] md:text-2xl">
              Made Personal
            </h3>
            <p className="step-detail-description relative z-[1] font-sans text-[12px] leading-relaxed text-muted-foreground">
              Choose with someone in mind: her favorite shapes, the colors she wears, a detail she would notice. Each piece has its own soft velvet pouch; each order has one GEA signature bag.
            </p>
          </div>
        </MobileCarousel>
      </section>

      <StitchLineDivider className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16" />

      <section className="relative overflow-hidden border-t border-border">
        <GrainOverlay opacity={0.03} />
        <div className="relative z-[1] mx-auto max-w-[1440px] px-5 py-16 text-center sm:px-6 md:px-12 md:py-24 lg:px-16">
          <HandDrawnFrame strokeColor="hsl(var(--foreground))">
            <h2 className="mb-4 font-serif text-3xl font-medium tracking-[-0.01em] text-ink md:text-4xl lg:text-5xl">
              You're Allowed{"\n"}to{" "}
              <ScribbleUnderline color="var(--brass)" delay={0.5}>
                Evolve
              </ScribbleUnderline>
            </h2>
            <p className="mx-auto mb-10 max-w-content font-sans text-[13px] leading-relaxed text-muted-foreground">
              One philosophy: quality worth keeping. Choose a single favorite, a fuller stack, or personal gifts for the people you love.
            </p>
            <TrustStrip variant="full" />
          </HandDrawnFrame>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[hsl(28,22%,34%)]">
        <GrainOverlay opacity={0.05} />
        <div className="relative z-[1] mx-auto max-w-[1440px] px-5 py-16 text-center sm:px-6 md:px-12 md:py-24 lg:px-16">
          <WaxSeal size={40} className="mx-auto mb-4" />
          <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.4em] text-[hsl(36,25%,78%)]">
            A Personal Starting Point
          </p>
          <h2 className="mb-4 font-serif text-2xl font-medium tracking-[0.04em] text-[hsl(36,33%,93%)] md:text-3xl lg:text-4xl">
            Find Her Style
          </h2>
          <p className="mx-auto mb-10 max-w-content font-sans text-[13px] leading-relaxed text-[hsl(36,20%,75%)]">
            Not sure what to give? Start with what she already loves. Explore the gift edit for pieces that feel like her.
          </p>
          <Link
            to="/browse?mode=gift"
            className="inline-block border px-10 py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] text-[#faf4e8] transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)", boxShadow: "4px 4px 0 var(--poppy-deep)" }}
          >
            Find Her Style ✿
          </Link>
        </div>
      </section>

      <BloomDivider />
      <SectionHeading label="The Details ✿" heading="Five Things to Know" script="a clear place to begin ✿" />
      <DotGridTexture className="mx-auto max-w-[1440px]" dotSize={0.5} spacing={22}>
        <section className="px-5 pb-16 sm:px-6 md:px-12 lg:px-16">
          <div className="flex flex-col gap-2 md:hidden">
            {trustStandards.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 border border-border bg-card px-3 py-2"
              >
                <item.icon className="h-4 w-4 flex-shrink-0 stroke-[1.3] text-foreground" />
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.12em]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
          <div className="hidden grid-cols-5 gap-4 md:grid">
            {trustStandards.map((item, idx) => (
              <div
                key={item.title}
                className="h-full border border-border bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-[3px] hover:border-2 hover:border-foreground"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Detail {String(idx + 1).padStart(2, "0")}
                  </span>
                  <item.icon className="h-5 w-5 stroke-[1.3] text-foreground" />
                </div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.15em]">
                  {item.title}
                </p>
                <p className="font-sans text-[11px] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </DotGridTexture>

      <div className="mx-auto hidden max-w-[1440px] px-5 pb-8 sm:px-6 md:flex md:px-12 lg:px-16">
        <WashiTapeNote label="A SMALL RITUAL" tapeColor="var(--seafoam)" rotation={-1}>
          <p className="font-serif text-sm italic leading-relaxed text-foreground/80">
            "The joy is in choosing something that feels like you."
          </p>
        </WashiTapeNote>
        <div className="max-w-md">
          <MarginNote attribution="GEA Care Team">
            For care guidance, tell us which piece you own. We can help you find the right next step.
          </MarginNote>
        </div>
      </div>

      <StitchLineDivider className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12 lg:px-16" />

      <SectionHeading label="Common Questions ✿" heading="Everything You Need to Know" script="ask us anything, really ✿" />
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-6 md:px-12 lg:px-16">
        <AccordionFAQ items={faqItems} />
      </section>

      <div className="mx-auto hidden max-w-[1440px] px-5 pb-12 sm:px-6 md:block md:px-12 lg:px-16">
        <div className="mt-10 flex justify-center">
          <SketchyBorderCard label="EDITOR'S NOTE" pathVariant={1} className="max-w-lg">
            <p className="font-serif text-sm italic leading-relaxed text-foreground/80">
              "A full stack, a thoughtful gift, a favorite for every day. Start with what feels personal."
            </p>
          </SketchyBorderCard>
        </div>
      </div>
    </PageLayout>
  );
};

export default HowItWorks;
