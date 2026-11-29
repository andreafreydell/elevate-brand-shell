import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/shared/AnimateIn";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { MarginNote } from "@/components/craft/MarginNote";
import { TornPaperEdge } from "@/components/craft/TornPaperEdge";
import { DiamondChainBorder } from "@/components/craft/DiamondChainBorder";
import { ScriptNumber } from "@/components/craft/ScriptNumber";
import { OrganicBlobTag } from "@/components/craft/OrganicBlobTag";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { TagRedStamp } from "@/components/craft/TagRedStamp";
import { StitchLineDivider } from "@/components/craft/StitchLineDivider";
import { WashiTapeNote } from "@/components/craft/WashiTapeNote";
import { StampBadge } from "@/components/craft/StampBadge";

const steps = [
  {
    "title": "Check the Details",
    "description": "Follow the care guidance for your piece. If you are unsure about its finish, stones, or cleaning method, ask us before treating it."
  },
  {
    "title": "Wipe Gently",
    "description": "Use a soft, dry cloth after wearing. Avoid abrasive cleaners, and remove jewelry before applying perfume, lotions, or cleaning products."
  },
  {
    "title": "Store Separately",
    "description": "Keep each piece in its own soft velvet pouch between wears. Give chains a little space to help reduce tangling and rubbing."
  }
];

const CareRepair = () => {
  return (
    <PageLayout>
      <PageHero
        label="The Atelier ✿"
        script="a little care, between wears ✿"
        headline={
          <>
            Cared for with
            <br />
            <ScribbleUnderline>Devotion</ScribbleUnderline>
          </>
        }
        subtitle="Jewelry you love deserves a little attention. These simple habits help you look after your pieces, with concierge support when you need guidance."
      />

      <TornPaperEdge className="max-w-[1440px] mx-auto" />

      <SectionHeading label="The Process" heading="Three Small Care Rituals" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <StaggerItem key={step.title}>
              <div className="border border-border bg-card p-8 h-full relative overflow-hidden">
                <GrainOverlay opacity={0.03} />
                <div className="flex items-center justify-between mb-4 relative z-[1]">
                  <OrganicBlobTag variant={index % 2 === 0 ? "coastal" : "statement"}>
                    Step <ScriptNumber>{String(index + 1).padStart(2, "0")}</ScriptNumber>
                  </OrganicBlobTag>
                  {index === 2 && <TagRedStamp size={16} />}
                </div>
                <h3 className="font-serif text-lg font-semibold tracking-[0.02em] mb-3 relative z-[1]">
                  {step.title}
                </h3>
                <p className="text-[12px] text-muted-foreground font-sans leading-relaxed relative z-[1]">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <DiamondChainBorder className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-16">
        <AnimateIn variant="fadeUp" duration={0.6}>
          <div className="border border-border bg-card p-10 md:p-14 relative overflow-hidden">
            <GrainOverlay opacity={0.03} />
            <StampBadge text="ATELIER" subtext="GEA" rotation={-8} className="absolute top-4 right-4 hidden md:inline-flex" />
            <p className="text-[10px] tracking-[0.3em] uppercase font-sans text-muted-foreground mb-4 relative z-[1]">
              Yours to Keep
            </p>
            <h3 className="font-serif text-xl md:text-2xl font-semibold tracking-[0.02em] mb-6 relative z-[1]">
              Simple Care <ScribbleUnderline color="var(--brass)" delay={0.4}>Guidelines</ScribbleUnderline>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-[1]">
              <div>
                <p className="text-[12px] text-foreground font-sans leading-relaxed mb-3">
                  <strong>Know your piece.</strong> Care needs vary by material and finish. Check its product details, and ask us if you need help choosing a cleaning method.
                </p>
                <p className="text-[12px] text-foreground font-sans leading-relaxed">
                  <strong>Avoid chemicals.</strong> Remove jewelry before applying perfume, lotions,
                  or cleaning products. These can dull metals and coatings.
                </p>
              </div>
              <div>
                <p className="text-[12px] text-foreground font-sans leading-relaxed mb-3">
                  <strong>Store in the pouch.</strong> Each piece comes in its own soft velvet pouch. Store separately to help reduce rubbing and tangles.
                </p>
                <p className="text-[12px] text-foreground font-sans leading-relaxed">
                  <strong>Need repair help?</strong> Send us a photo and your order details. We can explain the current options, availability, and any costs before you decide.
                </p>
              </div>
            </div>
          </div>
        </AnimateIn>
      </section>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-8 hidden md:flex justify-between items-start gap-8">
        <WashiTapeNote label="ATELIER NOTE" tapeColor="var(--brass)" rotation={-1}>
          <p className="font-serif text-sm italic leading-relaxed text-foreground/80">
            "A little attention is part of the ritual of wearing something you love."
          </p>
        </WashiTapeNote>
        <div className="max-w-md">
          <MarginNote attribution="GEA Atelier">
            Have a care question? Tell us which piece you own so we can give you guidance for that design.
          </MarginNote>
        </div>
      </div>

      <StitchLineDivider className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <section className="border-t border-border relative overflow-hidden">
        <GrainOverlay opacity={0.03} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 py-16 md:py-24 text-center relative z-[1]">
          <AnimateIn variant="fadeUp" duration={0.5}>
            <HandDrawnFrame strokeColor="hsl(var(--foreground))">
              <h2 className="font-serif text-2xl md:text-3xl tracking-[0.06em] uppercase font-medium mb-4">
                Help for the Pieces You Love
              </h2>
              <p className="text-[12px] text-muted-foreground font-sans mb-8">
                For current repair, return, or exchange details, contact our concierge with your order information.
              </p>
              <Link to="/contact?topic=damage" className="inline-block border px-8 py-3 text-[11px] tracking-[0.2em] uppercase font-sans text-[#faf4e8] transition-transform hover:-translate-y-0.5"
                style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)", boxShadow: "4px 4px 0 var(--poppy-deep)" }}>
                Ask About Care ✿
              </Link>
            </HandDrawnFrame>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default CareRepair;
