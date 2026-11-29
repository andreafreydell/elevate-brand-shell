import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ValueBlock } from "@/components/shared/ValueBlock";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/shared/AnimateIn";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { ScriptNumber } from "@/components/craft/ScriptNumber";
import { TornPaperEdge } from "@/components/craft/TornPaperEdge";
import { DiamondChainBorder } from "@/components/craft/DiamondChainBorder";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { MarginNote } from "@/components/craft/MarginNote";
import { StitchLineDivider } from "@/components/craft/StitchLineDivider";
import { DotGridTexture } from "@/components/craft/DotGridTexture";
import { WaxSeal } from "@/components/craft/WaxSeal";
import { Gem, Recycle, Wrench } from "lucide-react";

const stats = [
  {
    "value": "Choose",
    "label": "Pieces that fit the way you actually dress"
  },
  {
    "value": "Wear",
    "label": "Bring your favorites into everyday life"
  },
  {
    "value": "Care",
    "label": "A little attention between wears"
  },
  {
    "value": "Keep",
    "label": "A collection with personal meaning"
  }
];

const Sustainability = () => {
  return (
    <PageLayout>
      <PageHero
        label="Responsibility ✿"
        script="beauty to care for, day after day ✿"
        headline={
          <>
            Beauty with
            <br />
            <ScribbleUnderline>Intention</ScribbleUnderline>
          </>
        }
        subtitle="Too many pieces sit unworn. Our starting point is simple: choose what feels like you, wear it often, and give it a little care. Quality worth keeping."
      />

      <TornPaperEdge className="max-w-[1440px] mx-auto" />

      <SectionHeading label="Small Habits" heading="Make Every Piece Personal" />
      <DotGridTexture className="max-w-[1440px] mx-auto" dotSize={0.5} spacing={20}>
        <section className="px-5 sm:px-6 md:px-12 lg:px-16 pb-16">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="border border-border bg-card p-8 text-center h-full relative overflow-hidden">
                  <GrainOverlay opacity={0.03} />
                  <p className="font-serif text-3xl md:text-4xl font-medium mb-3 relative z-[1]">
                    <ScriptNumber>{stat.value}</ScriptNumber>
                  </p>
                  <p className="text-[10px] tracking-[0.15em] uppercase font-sans text-muted-foreground leading-relaxed relative z-[1]">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </DotGridTexture>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-12">
        <p className="max-w-[780px] mx-auto text-center text-[11px] leading-relaxed text-muted-foreground font-sans">
          Choose with intention, wear your favorites, and care for them between wears. Ask our concierge for material or sourcing details about a specific piece.
        </p>
      </section>

      <DiamondChainBorder className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <SectionHeading label="Our Approach" heading="Choose. Wear. Care." />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-12">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StaggerItem>
            <ValueBlock
              title="Choose with Intention"
              description="Start with what you love wearing. A piece that works with your wardrobe has more opportunities to become a favorite."
              className="bg-card"
              lucideIcon={Gem}
              label="Material 01"
            />
          </StaggerItem>
          <StaggerItem>
            <ValueBlock
              title="Make It Your Own"
              description="Repeat a favorite, try a new combination, or build a fuller stack. Personal style can grow from the pieces already in your collection."
              className="bg-card"
              lucideIcon={Recycle}
              label="Material 02"
            />
          </StaggerItem>
          <StaggerItem>
            <ValueBlock
              title="Care Between Wears"
              description="Store each piece separately in its soft velvet pouch and follow its care guidance. Contact us if a piece needs attention."
              className="bg-card"
              lucideIcon={Wrench}
              label="Material 03"
            />
          </StaggerItem>
        </StaggerContainer>
      </section>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-8 hidden md:block">
        <div className="max-w-md ml-auto">
          <MarginNote attribution="GEA Sustainability">
            The most personal collection is one you enjoy wearing. Start there.
          </MarginNote>
        </div>
      </div>

      <StitchLineDivider className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <section className="bg-[hsl(28,22%,34%)] relative overflow-hidden">
        <GrainOverlay opacity={0.05} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 py-16 md:py-24 text-center relative z-[1]">
          <WaxSeal size={36} className="mx-auto mb-4" />
          <AnimateIn variant="fadeUp" duration={0.6}>
            <HandDrawnFrame strokeColor="hsl(36,25%,78%)">
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-[hsl(36,33%,93%)] mb-4">
                Wear with <ScribbleUnderline color="var(--brass)" delay={0.5}>Intention</ScribbleUnderline>
              </h2>
              <p className="text-[13px] text-[hsl(36,20%,75%)] font-sans max-w-[420px] mx-auto mb-10">
                Choose a piece for your everyday, or a gift that feels like someone you love.
              </p>
              <Link
                to="/browse?mode=stack"
                className="inline-block border border-[hsl(36,25%,78%)] text-[hsl(36,25%,78%)] px-10 py-3.5 text-[11px] tracking-[0.2em] uppercase font-sans hover:bg-[hsl(36,25%,78%)] hover:text-[hsl(28,22%,34%)] transition-colors"
              >
                Build Your Stack
              </Link>
            </HandDrawnFrame>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Sustainability;
