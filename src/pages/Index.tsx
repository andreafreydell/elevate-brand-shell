import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { storefrontApiRequest, PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/shared/AnimateIn";
import { ProductImageRow } from "@/components/ProductImageRow";
import { photoSrcSet } from "@/lib/responsiveImages";
import { LandingScrollVideoHero } from "@/components/landing/LandingScrollVideoHero";
import { CategoryCarousel } from "@/components/landing/CategoryCarousel";
import { StackingBanner } from "@/components/landing/StackingBanner";
import { WaveTransition } from "@/components/landing/WaveTransition";
import { ArtOfStacking } from "@/components/landing/ArtOfStacking";
import { StackingGrid } from "@/components/landing/StackingGrid";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { GrainOverlay } from "@/components/craft/GrainOverlay";
import { WavyDivider } from "@/components/craft/WavyDivider";
import { MarginNote } from "@/components/craft/MarginNote";
import { OrganicBlobTag } from "@/components/craft/OrganicBlobTag";
import { StitchLineDivider } from "@/components/craft/StitchLineDivider";
import { WashiTapeNote } from "@/components/craft/WashiTapeNote";
import { HandDrawnFrame } from "@/components/craft/HandDrawnFrame";
import { SwayingStems } from "@/components/craft/SwayingStems";
import { Loader2 } from "lucide-react";

const Index = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 20 });
        if (data?.data?.products?.edges) {
          setProducts(data.data.products.edges);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <PageLayout>
      <SwayingStems density="full" />

      {/* Module A — big static category bubbles + large slow-moving banner */}
      <CategoryCarousel />
      <StackingBanner />
      <WaveTransition />

      <LandingScrollVideoHero />

      {/* Module B — surfaces right after the video experience */}
      <ArtOfStacking />

      <StitchLineDivider className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16" />

      <SectionHeading label="The Details ✿" heading="Thoughtfully Chosen" script="a gift for her, a little more for you ✿" />
      <section className="material-section-mobile max-w-[1180px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-6">
        <StaggerContainer className="material-grid-mobile flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-1 px-1 md:grid md:grid-cols-3 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
          <StaggerItem className="w-[150px] shrink-0 snap-start md:w-auto md:shrink-0">
            <div className="flex flex-col h-full transition-transform duration-300 ease-out hover:scale-[1.02]">
              <div className="material-image-mobile aspect-[16/10] max-h-[280px] overflow-hidden relative">
                <img src="/images/material-steel.webp" srcSet={photoSrcSet("material-steel")} sizes="(min-width: 768px) 380px, 150px" alt="Layered gold-tone chain necklaces" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                <div className="absolute top-3 left-3">
                  <OrganicBlobTag variant="coastal">Her Style</OrganicBlobTag>
                </div>
              </div>
              <div className="material-text-mobile bg-card border-t border-border p-5 flex-1 flex flex-col justify-start">
                <p className="material-label text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans mb-2 font-medium">Thoughtful Gifting</p>
                <p className="material-description text-[11px] text-muted-foreground font-sans leading-relaxed">Choose a piece that echoes what she already loves — then make it personal.</p>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem className="w-[150px] shrink-0 snap-start md:w-auto md:shrink-0">
            <div className="flex flex-col h-full transition-transform duration-300 ease-out hover:scale-[1.02]">
              <div className="material-image-mobile aspect-[16/10] max-h-[280px] overflow-hidden relative">
                <img src="/images/material-moissanite.webp" srcSet={photoSrcSet("material-moissanite")} sizes="(min-width: 768px) 380px, 150px" alt="Layered tennis necklaces on a model" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                <div className="absolute top-3 left-3">
                  <OrganicBlobTag variant="classic">Your Stack</OrganicBlobTag>
                </div>
              </div>
              <div className="material-text-mobile bg-card border-t border-border p-5 flex-1 flex flex-col justify-start">
                <p className="material-label text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans mb-2 font-medium">More Ways to Wear</p>
                <p className="material-description text-[11px] text-muted-foreground font-sans leading-relaxed">Mix lengths, shapes, and textures to build a stack that feels like you.</p>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem className="w-[150px] shrink-0 snap-start md:w-auto md:shrink-0">
            <div className="flex flex-col h-full transition-transform duration-300 ease-out hover:scale-[1.02]">
              <div className="material-image-mobile aspect-[16/10] max-h-[280px] overflow-hidden relative">
                <img src="/images/material-lifecycle.webp" srcSet={photoSrcSet("material-lifecycle")} sizes="(min-width: 768px) 380px, 150px" alt="Gold-tone earrings and chain jewelry" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                <div className="absolute top-3 left-3">
                  <OrganicBlobTag variant="statement">Ready to Give</OrganicBlobTag>
                </div>
              </div>
              <div className="material-text-mobile bg-card border-t border-border p-5 flex-1 flex flex-col justify-start">
                <p className="material-label text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans mb-2 font-medium">The Finishing Touch</p>
                <p className="material-description text-[11px] text-muted-foreground font-sans leading-relaxed">A soft velvet pouch for each piece. One signature bag with every order.</p>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      <div className="max-w-[1180px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 pb-5 hidden md:flex justify-between items-start gap-8">
        <WashiTapeNote label="STYLE NOTE" tapeColor="var(--seafoam)" rotation={-1}>
          <p className="font-serif text-sm italic leading-relaxed text-foreground/80">
            Start with a piece you love. Build around it.
          </p>
        </WashiTapeNote>
        <div className="max-w-md">
          <MarginNote attribution="The GEA Details">
            Choose any eligible jewelry from our 2026 collection. Mix your own selection; the offer follows your piece count.
          </MarginNote>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : products.length > 0 ? (
        <>
          <WavyDivider className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 mt-4" />
          <SectionHeading label="Discover ✿" heading="The Edit" script="find a piece to make your own" headingMobile />
          <ProductImageRow products={products} />
        </>
      ) : null}

      {/* Module C — the styling feed */}
      <StackingGrid />

      <section className="hidden md:block bg-[hsl(28,22%,34%)] relative overflow-hidden">
        <GrainOverlay opacity={0.04} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 py-12 md:py-16 text-center relative z-[1]">
          <AnimateIn variant="fadeUp" duration={0.6}>
            <HandDrawnFrame strokeColor="hsl(36,25%,78%)">
              <div className="py-6">
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-[-0.01em] text-[hsl(36,33%,93%)] mb-6 normal-case">
                  Bloom <ScribbleUnderline color="var(--brass)">Freely</ScribbleUnderline>.
                </h2>
                <p className="text-[13px] text-[hsl(36,20%,75%)] font-sans max-w-[400px] mx-auto mb-6 leading-relaxed">
                  A thoughtful gift for her. A fuller stack for you. Choose the pieces that feel right, and make them part of your everyday.
                </p>
                <Link
                  to="/browse?mode=stack"
                  className="inline-block border px-10 py-3.5 text-[11px] tracking-[0.2em] uppercase font-sans text-[#faf4e8] transition-transform hover:-translate-y-0.5"
                  style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)", boxShadow: "4px 4px 0 var(--poppy-deep)" }}
                >
                  Build Your Stack
                </Link>
              </div>
            </HandDrawnFrame>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
