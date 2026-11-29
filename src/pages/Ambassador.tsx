import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/shared/AnimateIn";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { TornPaperEdge } from "@/components/craft/TornPaperEdge";
import { DiamondChainBorder } from "@/components/craft/DiamondChainBorder";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { WaxSeal } from "@/components/craft/WaxSeal";
import { StampBadge } from "@/components/craft/StampBadge";
import { TagRedStamp } from "@/components/craft/TagRedStamp";

const benefits = [
  "Tell us about your style and the community you speak to.",
  "Share examples of your work and the channels you use.",
  "Describe the GEA pieces or stories you would like to explore.",
  "Suggest an idea for styling, gifting, or everyday jewelry.",
  "Ask about current collaboration opportunities and terms.",
  "Agree on the details with our team before creating content. ✿"
];
const qualifications = [
  "A clear personal point of view around style, beauty, or dressing.",
  "Thoughtful content or community presence, even if your audience is niche.",
  "An affinity for personal style, thoughtful gifts, and quality worth keeping.",
  "Comfort sharing honest product feedback and your own styling perspective."
];
const deliverables = [
  "Share your idea, audience, and proposed channels with the team.",
  "Discuss content scope, timing, compensation, and product arrangements directly.",
  "Confirm any usage permissions and disclosure requirements before publishing.",
  "Create only after both sides have agreed on the collaboration details."
];

const Ambassador = () => {
  return (
    <PageLayout>
      <PageHero
        label="Represent ✿"
        script="carry the garden with you ✿"
        headline={
          <>
            Become a GEA
            <br />
            <ScribbleUnderline>Ambassador</ScribbleUnderline>
          </>
        }
        subtitle="Have a point of view on personal style? Tell us how you would bring GEA jewelry, thoughtful gifting, or a fuller stack into your world."
      />

      <TornPaperEdge className="max-w-[1440px] mx-auto" />

      <SectionHeading label="The Program" heading="Start a Conversation" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-16">
        <div className="max-w-[600px] mx-auto relative">
          <StampBadge
            text="AMBASSADOR"
            subtext="GEA"
            rotation={-8}
            className="absolute -top-6 -right-10 hidden lg:inline-flex"
          />
          <StaggerContainer className="space-y-0">
            {benefits.map((benefit, index) => (
              <StaggerItem key={benefit}>
                <div className="flex items-start gap-3 border-b border-border pb-4 pt-4">
                  <span className="mt-1 w-1.5 h-1.5 bg-foreground flex-shrink-0" />
                  <span className="text-[13px] font-sans text-foreground">{benefit}</span>
                  {index === benefits.length - 1 && (
                    <TagRedStamp size={14} className="flex-shrink-0 mt-0.5" />
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <DiamondChainBorder className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <SectionHeading label="Who It's For" heading="Qualification Criteria" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-12">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {qualifications.map((item) => (
            <StaggerItem key={item}>
              <div className="h-full border border-border bg-card p-8 relative overflow-hidden">
                <GrainOverlay opacity={0.03} />
                <p className="text-[13px] leading-relaxed font-sans text-foreground relative z-[1]">{item}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <SectionHeading label="Before We Begin" heading="Make the Details Clear" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-16">
        <div className="max-w-[760px] mx-auto border border-border bg-card p-8 md:p-10">
          <StaggerContainer className="space-y-0">
            {deliverables.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 border-b border-border pb-4 pt-4 last:border-b-0 last:pb-0">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-foreground" />
                  <span className="font-sans text-[13px] leading-relaxed text-foreground">{item}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-card border-t border-border relative overflow-hidden">
        <GrainOverlay opacity={0.03} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 py-16 md:py-24 text-center relative z-[1]">
          <WaxSeal size={36} className="mx-auto mb-4" />
          <AnimateIn variant="fadeUp" duration={0.5}>
            <HandDrawnFrame strokeColor="hsl(var(--foreground))">
              <h2 className="font-serif text-2xl md:text-3xl tracking-[0.06em] uppercase font-medium mb-4">
                Apply to{" "}
                <ScribbleUnderline color="var(--brass)" delay={0.4}>
                  Represent
                </ScribbleUnderline>
              </h2>
              <p className="text-[12px] text-muted-foreground font-sans mb-8 max-w-[420px] mx-auto">
                Share your platform, audience, and why GEA is a fit for your voice. Ask the team about current availability and collaboration terms.
              </p>
              <Link to="/contact?topic=ambassador" className="inline-block border px-8 py-3 text-[11px] tracking-[0.2em] uppercase font-sans text-[#faf4e8] transition-transform hover:-translate-y-0.5"
                style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)", boxShadow: "4px 4px 0 var(--poppy-deep)" }}>
                Send Your Introduction
              </Link>
            </HandDrawnFrame>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Ambassador;
