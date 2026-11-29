import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/shared/AnimateIn";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { TornPaperEdge } from "@/components/craft/TornPaperEdge";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { TagRedStamp } from "@/components/craft/TagRedStamp";
import { StitchLineDivider } from "@/components/craft/StitchLineDivider";
import { WashiTapeNote } from "@/components/craft/WashiTapeNote";
import { MarkerCircle } from "@/components/craft/MarkerCircle";
import { ScriptNumber } from "@/components/craft/ScriptNumber";
import { Gift, Users, Sparkles } from "lucide-react";

const referralDetails = [
  {
    "title": "A Personal Starting Point",
    "description": "Send her a piece that reminds you of her, or let her explore Find Her Style. The thought is in the choosing."
  },
  {
    "title": "Gifts or a Shared Stack",
    "description": "Mix any eligible pieces: 1 for $39.95, 5 for $79.95 ($15.99 each), or 10 for $119.95 (about $12 each)."
  },
  {
    "title": "Referral Questions",
    "description": "Ask our concierge about any current referral offers and their terms before sharing a code or expecting a reward."
  }
];

const ReferFriend = () => {
  return (
    <PageLayout>
      <PageHero
        label="Community ✿"
        script="blooming is better with friends ✿"
        headline={
          <>
            Share the
            <br />
            <ScribbleUnderline>Style</ScribbleUnderline>
          </>
        }
        subtitle="Found something she would love? Share a piece, a styling idea, or a gift chosen just for her."
      />

      <TornPaperEdge className="max-w-[1440px] mx-auto" />

      <SectionHeading label="Pass It On" heading="A Little More Personal" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-12">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StaggerItem>
            <div className="border border-border bg-card p-8 text-center h-full relative overflow-hidden">
              <GrainOverlay opacity={0.03} />
              <Gift className="h-6 w-6 mx-auto mb-4 stroke-[1.3] relative z-[1]" />
              <h3 className="font-serif text-lg font-semibold mb-2 relative z-[1]">Find Her Style</h3>
              <p className="text-[12px] text-muted-foreground font-sans leading-relaxed relative z-[1]">
                Start with what makes her{" "}
                <MarkerCircle color="var(--seafoam)">
                  <span className="font-semibold text-foreground">her</span>
                </MarkerCircle>{" "}
                — the shapes, colors, and little details she reaches for.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="border border-border bg-foreground text-background p-8 text-center h-full relative overflow-hidden">
              <GrainOverlay opacity={0.05} />
              <TagRedStamp size={18} className="absolute top-3 right-3" />
              <Users className="h-6 w-6 mx-auto mb-4 stroke-[1.3] relative z-[1]" />
              <h3 className="font-serif text-lg font-semibold mb-2 text-background relative z-[1]">Share a Favorite</h3>
              <p className="text-[12px] text-background/70 font-sans leading-relaxed relative z-[1]">
                <ScriptNumber className="text-background/90">1</ScriptNumber> piece can say, “I saw this and thought of you.” Send her a link to your favorite.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="border border-border bg-card p-8 text-center h-full relative overflow-hidden">
              <GrainOverlay opacity={0.03} />
              <Sparkles className="h-6 w-6 mx-auto mb-4 stroke-[1.3] relative z-[1]" />
              <h3 className="font-serif text-lg font-semibold mb-2 relative z-[1]">Make It a Gift</h3>
              <p className="text-[12px] text-muted-foreground font-sans leading-relaxed relative z-[1]">
                Each piece comes in its own soft velvet pouch, with one GEA signature bag per order.
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-8 hidden md:flex justify-center">
        <WashiTapeNote label="A LITTLE THOUGHT" tapeColor="var(--seafoam)" rotation={-1.5}>
          <p className="font-serif text-sm italic leading-relaxed text-foreground/80">
            "Start with the friend who already borrows your jewelry. You know her style."
          </p>
        </WashiTapeNote>
      </div>

      <StitchLineDivider className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <SectionHeading label="The Details" heading="Choose Something She Will Love" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {referralDetails.map((item) => (
            <StaggerItem key={item.title}>
              <div className="h-full border border-border bg-card p-8 relative overflow-hidden">
                <GrainOverlay opacity={0.03} />
                <h3 className="mb-3 font-serif text-lg font-semibold relative z-[1]">{item.title}</h3>
                <p className="text-[12px] leading-relaxed text-muted-foreground font-sans relative z-[1]">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section className="border-t border-border relative overflow-hidden">
        <GrainOverlay opacity={0.03} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 py-16 md:py-24 text-center relative z-[1]">
          <AnimateIn variant="fadeUp" duration={0.5}>
            <HandDrawnFrame strokeColor="hsl(var(--foreground))">
              <h2 className="font-serif text-2xl md:text-3xl tracking-[0.06em] uppercase font-medium mb-4">
                Style Is Better When{" "}
                <ScribbleUnderline color="var(--brass)" delay={0.4}>
                  Shared
                </ScribbleUnderline>
              </h2>
              <p className="text-[12px] text-muted-foreground font-sans mb-8 max-w-[480px] mx-auto">
                Not sure what to choose? Explore Find Her Style for a gift that feels personal.
              </p>
              <Link to="/browse?mode=gift" className="inline-block border px-8 py-3 text-[11px] tracking-[0.2em] uppercase font-sans text-[#faf4e8] transition-transform hover:-translate-y-0.5"
                style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)", boxShadow: "4px 4px 0 var(--poppy-deep)" }}>
                Find Her Style
              </Link>
            </HandDrawnFrame>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default ReferFriend;
