import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Gift, Heart, Sparkles } from "lucide-react";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { money, stackSavingsCents } from "@/lib/retailOffer";

const steps = [
  { number: "01", title: "Find her style", description: "Start with the shapes, colors, and little details she already loves." },
  { number: "02", title: "Make your mix", description: "Choose 1, 5, or 10 eligible pieces. Every selection is your own." },
  { number: "03", title: "Give, wear, enjoy", description: "Each piece arrives in a soft velvet pouch, with one signature bag per order." },
];
const offers = [
  { name: "One Perfect Piece", label: "1 Piece", price: "$39.95", perPiece: "$39.95 per piece", script: "a little something ✿", detail: "A thoughtful gift, or the piece your stack is missing.", route: "/browse?mode=gift", highlighted: false },
  { name: "A Fuller Stack", label: "5 Pieces", price: "$79.95", perPiece: "$15.99 per piece", script: `you save ${money(stackSavingsCents(5))} ✿`, detail: "A few for her, a few for you. Make your own mix.", route: "/browse?mode=stack", highlighted: false },
  { name: "Room to Play", label: "10 Pieces", price: "$119.95", perPiece: "about $12 per piece", script: `you save ${money(stackSavingsCents(10))} ✿`, detail: "Five more pieces for just $40 more. Our best value.", route: "/browse?mode=stack", highlighted: true },
];
// The hero price ladder: the whole offer, readable in one glance.
const ladder = [
  { pieces: "1 piece", total: "$39.95", each: "a perfect gift" },
  { pieces: "5 pieces", total: "$79.95", each: "$15.99 each" },
  { pieces: "10 pieces", total: "$119.95", each: "about $12 each" },
];
const assurances = [
  { icon: Gift, text: "Thoughtful Gifts" },
  { icon: Sparkles, text: "Your Own Mix" },
  { icon: Heart, text: "Yours to Keep" },
];

// TEST BRANCH (flowers-hero-video-test): the tall 9:16 "flowers gently turn" clip.
// The scroll pans the vertical crop from the TOP of the video to the BOTTOM as you
// move down the section, so the embroidered story reveals itself top-to-bottom while
// the footage gently plays. Sources stay local for preview; CDN-host at full quality
// (no re-encode) before merge.
// Optimized, faststart-streamable encodes (~9MB, down from 23MB) — same clip,
// re-encoded at high quality. WebM/VP9 first for modern browsers, H.264 MP4
// fallback for Safari/iOS.
const heroVideoWebm = "/videos/flowers-hero.webm";
const heroVideoMp4 = "/videos/flowers-hero.mp4";
const heroPosterSrc = "/videos/flowers-hero-poster.webp";

// A soft, light cream scrim placed behind text blocks only — keeps the beige feel
// while making the dark copy crystal-clear over the embroidery (no dark gradient).
const scrim =
  "bg-[hsl(36_33%_93%_/_0.8)] supports-[backdrop-filter]:bg-[hsl(36_33%_93%_/_0.62)] backdrop-blur-[4px] rounded-[4px]";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export const LandingScrollVideoHero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<number | null>(null);
  const [videoHasError, setVideoHasError] = useState(false);
  // The hero clip is heavy, so we hold off fetching it until the section is
  // near the viewport. The poster shows immediately; the video streams in as
  // you approach — keeping the initial page load (carousel/banner) fast.
  const [videoActive, setVideoActive] = useState(false);

  const getScrollProgress = useCallback(() => {
    const section = sectionRef.current;

    if (!section) return 0;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const sectionHeight = section.offsetHeight;
    // Finish the pan a touch before the section ends so the bottom of the clip
    // (the modern city) is fully revealed just after Philosophy and held for a
    // beat (the spacer below) before the video releases. The tail is shorter on
    // mobile, where the near-square crop made the city dwell far too long.
    const tail = window.innerWidth < 768 ? 0.2 : 0.5;
    const scrollRange = Math.max(1, sectionHeight - window.innerHeight * (1 + tail));

    return clamp((window.scrollY - sectionTop) / scrollRange);
  }, []);

  // Pan the tall video's vertical crop with scroll: top (0%) at the top of the
  // section, bottom (100%) by the end. Written straight to the DOM node each frame
  // to avoid re-render jank.
  const updateMedia = useCallback(() => {
    const progress = getScrollProgress();
    const posY = `${(progress * 100).toFixed(2)}%`;
    const media = videoRef.current ?? imgRef.current;
    if (media) media.style.objectPosition = `50% ${posY}`;
  }, [getScrollProgress]);

  const requestUpdate = useCallback(() => {
    if (frameRef.current !== null) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      updateMedia();
    });
  }, [updateMedia]);

  // Defer loading the heavy clip until the hero is approaching the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || videoActive) return;
    if (typeof IntersectionObserver === "undefined") {
      setVideoActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVideoActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [videoActive]);

  // Once active, load + keep the clip gently playing (muted, inline) for the
  // "flowers turn" motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoHasError || !videoActive) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.load();
    video.play().catch(() => undefined);
  }, [videoActive, videoHasError]);

  useEffect(() => {
    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [requestUpdate]);

  return (
    <section ref={sectionRef} className="relative bg-background text-foreground">
      <div className="sticky top-0 h-screen overflow-hidden">
        {!videoHasError ? (
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            preload="none"
            poster={heroPosterSrc}
            aria-label="GEA jewelry styling video"
            onError={() => setVideoHasError(true)}
            style={{ objectPosition: "50% 0%" }}
            className="absolute inset-0 h-full w-full transform-gpu object-cover [backface-visibility:hidden]"
          >
            {videoActive && <source src={heroVideoWebm} type="video/webm" />}
            {videoActive && <source src={heroVideoMp4} type="video/mp4" />}
          </video>
        ) : (
          <img
            ref={imgRef}
            src={heroPosterSrc}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            style={{ objectPosition: "50% 0%" }}
            className="absolute inset-0 h-full w-full transform-gpu object-cover [backface-visibility:hidden]"
          />
        )}
      </div>

      <div className="relative z-[1] -mt-[100vh] transform-gpu isolate px-5 sm:px-6 md:px-12 lg:px-16 [backface-visibility:hidden]">
        <section className="mx-auto flex min-h-screen max-w-[760px] flex-col items-center justify-center py-24 text-center">
          <div className={`${scrim} px-6 py-8 md:px-10 md:py-10`}>
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.28em] text-foreground md:mb-6 md:tracking-[0.4em]">
              Gifts for Her <span aria-hidden="true" style={{ color: "var(--poppy-deep)" }}>✿</span> A Stack for You
            </p>
            <h1
              className="hero-display mb-4 whitespace-pre-line text-foreground md:mb-5"
              style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.6rem)" }}
            >
              Something beautiful for{"\n"}
              <ScribbleUnderline color="var(--brass)" delay={0.2}>
                every woman
              </ScribbleUnderline>{" "}
              on your list.
            </h1>
            <p className="mx-auto mb-6 max-w-[440px] font-sans text-[12px] leading-relaxed text-foreground md:mb-7 md:text-[13px]">
              Stackable jewelry made to be worn and kept. Mix any pieces — the more you choose, the less each one costs.
            </p>

            <Link
              to="/browse?mode=gift"
              aria-label="Shop the offer: 1 piece $39.95, 5 pieces $79.95, 10 pieces $119.95"
              className="group mx-auto mb-7 grid max-w-[520px] grid-cols-3 border border-foreground/25 bg-[hsl(36_33%_96%_/_0.75)] text-foreground transition-colors hover:border-foreground/50"
            >
              {ladder.map((step, index) => {
                const best = index === ladder.length - 1;
                return (
                  <div
                    key={step.pieces}
                    className={`relative px-2 py-3 md:px-4 md:py-4 ${index > 0 ? "border-l border-foreground/20" : ""}`}
                    style={best ? { background: "hsl(var(--foreground))", color: "hsl(var(--background))" } : undefined}
                  >
                    {best && (
                      <span
                        className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap border border-dashed px-2 text-[0.95rem] leading-tight"
                        style={{ fontFamily: "var(--font-script)", color: "var(--poppy-deep)", background: "var(--rose-soft)", borderColor: "var(--poppy)", transform: "translateX(-50%) rotate(-2deg)" }}
                      >
                        best value
                      </span>
                    )}
                    <p className="font-sans text-[9px] uppercase tracking-[0.22em] opacity-75 md:text-[10px]">{step.pieces}</p>
                    <p className="mt-1 font-serif text-xl leading-none md:text-[1.7rem]">{step.total}</p>
                    <p className="mt-1.5 font-sans text-[10px] md:text-[11px]" style={!best && index > 0 ? { color: "var(--poppy-deep)" } : undefined}>
                      {step.each}
                    </p>
                  </div>
                );
              })}
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/browse?mode=gift" className="inline-block border px-8 py-3 font-sans text-[10px] uppercase tracking-[0.2em] text-[#faf4e8] transition-transform hover:-translate-y-0.5 md:px-10 md:py-3.5 md:text-[11px]" style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)", boxShadow: "4px 4px 0 hsl(30 12% 10% / 0.45)" }}>
                Find Her Style
              </Link>
              <Link to="/browse?mode=stack" className="inline-block border-b border-foreground/40 pb-1 font-sans text-[10px] uppercase tracking-[0.2em] text-foreground transition-opacity hover:opacity-75 md:text-[11px]">
                Build Your Stack
              </Link>
            </div>
            <p className="mx-auto mt-5 max-w-[440px] font-sans text-[10px] leading-relaxed text-foreground/80 md:text-[11px]">
              Each piece in a soft velvet pouch · One signature GEA bag per order
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] py-12 md:py-16">
          <div className={`mx-auto mb-8 block w-full max-w-[640px] px-6 py-6 text-center ${scrim}`}>
            <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.35em] text-foreground">
              The Process <span aria-hidden="true" style={{ color: "var(--poppy-deep)" }}>✿</span>
            </p>
            <h2 className="font-serif text-2xl uppercase tracking-[0.08em] text-foreground md:text-4xl">
              How It Works
            </h2>
            <p className="mt-2 text-[1.25rem]" style={{ fontFamily: "var(--font-script)", color: "var(--poppy-deep)" }}>
              a little thought goes a long way ✿
            </p>
          </div>
          <ol className={`mx-auto grid max-w-[600px] gap-3 px-6 py-6 md:gap-3.5 ${scrim}`}>
            {steps.map((step) => (
              <li key={step.number} className="flex items-baseline gap-3">
                <span
                  className="shrink-0 text-[1.45rem] leading-none"
                  style={{ fontFamily: "var(--font-script)", color: "var(--poppy-deep)" }}
                >
                  {step.number}
                </span>
                <p className="text-[13px] leading-snug text-foreground md:text-[14px]">
                  <span className="font-serif font-semibold text-foreground">{step.title}.</span>{" "}
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-7 text-center">
            <Link
              to="/browse?mode=stack"
              className="inline-block border-b border-foreground/40 pb-1 font-sans text-[10px] uppercase tracking-[0.25em] text-foreground/80 transition-opacity hover:opacity-75 md:text-[11px]"
            >
              Build Your Stack
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-[1040px] py-12 md:py-16">
          <div className={`mx-auto mb-8 block w-full max-w-[640px] px-6 py-6 text-center ${scrim}`}>
            <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.35em] text-foreground">
              Your Selection <span aria-hidden="true" style={{ color: "var(--poppy-deep)" }}>✿</span>
            </p>
            <h2 className="font-serif text-2xl uppercase tracking-[0.08em] text-foreground md:text-4xl">
              Choose Your Mix
            </h2>
            <p className="mt-2 text-[1.25rem]" style={{ fontFamily: "var(--font-script)", color: "var(--poppy-deep)" }}>
              the fuller the stack, the sweeter the price ✿
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {offers.map((offer) => (
              <Link
                key={offer.name}
                to={offer.route}
                className={`group relative block p-6 shadow-[0_18px_50px_hsl(30_12%_10%_/_0.14)] transition-transform hover:-translate-y-1 md:p-8 ${
                  offer.highlighted ? "border border-dashed bg-foreground text-background" : "card-frosted text-foreground"
                }`}
                style={offer.highlighted ? { borderColor: "var(--poppy)" } : undefined}
              >
                {offer.highlighted && (
                  <span
                    className="absolute -top-4 left-6 inline-block border border-dashed px-3 py-0.5 text-[1rem]"
                    style={{ fontFamily: "var(--font-script)", color: "var(--poppy-deep)", background: "var(--rose-soft)", borderColor: "var(--poppy)", transform: "rotate(-2deg)" }}
                  >
                    best value ✿
                  </span>
                )}
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className={`mb-2 font-sans text-[10px] uppercase tracking-[0.3em] ${offer.highlighted ? "text-background/70" : "text-foreground"}`}>
                      {offer.label}
                    </p>
                    <h3 className={`font-serif text-xl font-semibold tracking-[0.02em] md:text-2xl ${offer.highlighted ? "text-background" : "text-foreground"}`}>
                      {offer.name}
                    </h3>
                  </div>
                  <Check className={`h-5 w-5 shrink-0 stroke-[1.4] ${offer.highlighted ? "text-background/75" : "text-foreground"}`} />
                </div>
                <p className={`font-serif text-3xl font-medium md:text-4xl ${offer.highlighted ? "text-background" : "text-foreground"}`}>
                  {offer.price}
                </p>
                <p className={`mt-1 font-sans text-[9px] tracking-[0.04em] ${offer.highlighted ? "text-background/70" : "text-foreground/80"}`}>
                  {offer.perPiece}
                </p>
                <p
                  className="mt-2 text-[1.15rem]"
                  style={{ fontFamily: "var(--font-script)", color: offer.highlighted ? "var(--rose)" : "var(--poppy-deep)" }}
                >
                  {offer.script}
                </p>
                <p className={`mt-4 font-sans text-[12px] leading-relaxed ${offer.highlighted ? "text-background/80" : "text-foreground"}`}>
                  {offer.detail}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 auto-rows-fr md:grid-cols-3">
            {assurances.map((item) => (
              <div
                key={item.text}
                className="flex h-full items-center justify-center gap-2 border border-foreground/20 bg-[hsl(36_33%_94%_/_0.7)] px-3 py-2 text-center font-sans text-[9px] uppercase tracking-[0.14em] text-foreground backdrop-blur-[2px] md:text-[10px]"
              >
                <item.icon className="h-3.5 w-3.5 shrink-0 stroke-[1.4]" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <div className={`mx-auto mt-5 block w-full max-w-[700px] px-6 py-4 text-center ${scrim}`}>
            <p className="font-sans text-[12px] leading-relaxed text-foreground md:text-[13px]">
              Choose any eligible jewelry. Mix categories, colors, and styles — every piece is your choice.
              No fixed sets: the price simply follows how many pieces you pick. ✿
            </p>
          </div>

          <div className={`mx-auto mt-5 block w-full max-w-[700px] px-6 py-5 text-center ${scrim}`} style={{ borderTop: "2px solid var(--poppy)" }}>
            <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-foreground/70">
              The finishing touch <span aria-hidden="true" style={{ color: "var(--poppy-deep)" }}>✿</span>
            </p>
            <p className="mx-auto mt-2 max-w-[560px] font-sans text-[13px] leading-relaxed text-foreground md:text-[14px]">
              Each piece comes in its own <span className="font-semibold">soft velvet pouch</span>,
              with one signature bag per order. A little care, ready to give — or keep.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[860px] py-12 md:py-16">
          <div className={`mx-auto mb-7 block w-full max-w-[600px] px-6 py-6 text-center ${scrim}`}>
            <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.35em] text-foreground">
              Philosophy <span aria-hidden="true" style={{ color: "var(--poppy-deep)" }}>✿</span>
            </p>
            <h2 className="font-serif text-2xl uppercase tracking-[0.08em] text-foreground md:text-4xl">
              Good Taste, More Possibilities
            </h2>
            <p className="mt-2 text-[1.25rem]" style={{ fontFamily: "var(--font-script)", color: "var(--poppy-deep)" }}>
              for her style and your everyday ✿
            </p>
          </div>

          {/* Inline comparison — transparent so the video reads through to the end. */}
          <div className={`mx-auto grid max-w-[640px] gap-4 px-6 py-7 md:grid-cols-2 ${scrim}`}>
            <div>
              <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.3em] text-foreground">
                A Gift That Feels Like Her
              </p>
              <p className="font-sans text-[13px] leading-relaxed text-foreground md:text-[14px]">
                Finding something personal starts with her style: the colors she reaches for, the shapes she wears, the details that feel like her.
              </p>
            </div>
            <div className="md:border-l md:border-foreground/15 md:pl-4">
              <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--poppy-deep)" }}>
                More Room for Your Style
              </p>
              <p className="font-sans text-[13px] leading-relaxed text-foreground md:text-[14px]">
                A fuller stack should leave room in your budget. Choose the pieces you love, mix them your way, and keep making them your own.
              </p>
            </div>
          </div>
        </section>

        {/* Tail spacer: holds the fully-panned final frame (the modern city at
            the bottom of the clip) visible for a beat after Philosophy. Shorter
            on mobile so the city doesn't dwell ~2.5x too long. */}
        <div aria-hidden="true" className="h-[20vh] md:h-[50vh]" />
      </div>
    </section>
  );
};
