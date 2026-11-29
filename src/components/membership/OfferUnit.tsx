import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { RETAIL_OFFERS, money } from "@/lib/retailOffer";
interface OfferUnitProps { variant?:"compact"|"standard"|"full"; ctaHref?:string; }
export const OfferUnit=({variant="standard",ctaHref="/browse?mode=gift"}:OfferUnitProps)=> {
 if(variant==="compact") return <div className="border border-border bg-card p-6">
  <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.25em] text-muted-foreground">The 2026 gifting offer</p>
  <div className="space-y-3">{RETAIL_OFFERS.map(o=><div key={o.quantity} className="flex items-baseline justify-between gap-3"><span className="font-sans text-[12px]">{o.quantity} {o.quantity===1?"piece":"pieces"}</span><span className="font-serif text-base">{money(o.totalCents)}<span className="ml-2 font-sans text-[10px] text-muted-foreground">{o.unitLabel}</span></span></div>)}</div>
  <p className="mt-4 text-[11px] font-sans text-muted-foreground">Five more pieces for just $40 more. Mix any eligible pieces.</p>
  <Link to={ctaHref} className="cta-underline mt-4 inline-block">Find Her Style</Link>
 </div>;
 return <div className="space-y-8"><div id="tiers" className="tier-grid-mobile mx-auto grid max-w-[1120px] grid-cols-1 gap-4 md:grid-cols-3">{RETAIL_OFFERS.map(o=><Link key={o.quantity} to={`${ctaHref}${ctaHref.includes("?")?"&":"?"}target=${o.quantity}`} className={`tier-card-mobile group flex h-full flex-col border border-border transition-transform duration-300 ease-out hover:-translate-y-[3px] ${o.quantity===10?"bg-foreground text-background":"bg-card"}`}>
  <div className="tier-header-mobile border-b border-current/15 p-8 md:p-10"><p className="tier-label mb-3 font-sans text-[10px] uppercase tracking-[0.3em] opacity-70">{o.quantity===10?"Best value":`${o.quantity} ${o.quantity===1?"piece":"pieces"}`}</p><h3 className="tier-name-mobile mb-2 font-serif text-2xl font-semibold tracking-[0.02em] md:text-3xl">{o.name}</h3><p className="tier-pieces-mobile font-serif text-lg">{o.quantity} {o.quantity===1?"piece":"pieces"} to give, stack or keep</p></div>
  <div className="tier-price-section-mobile border-b border-current/15 px-8 py-6 md:px-10"><span className="tier-price-mobile font-serif text-3xl font-medium md:text-4xl">{money(o.totalCents)}</span><p className="mt-2 font-sans text-[11px] opacity-75">{o.unitLabel}</p></div>
  <div className="tier-features-mobile flex-1 p-8 md:p-10"><p className="font-sans text-[12px] leading-relaxed opacity-80">{o.description}</p><ul className="mt-4 space-y-3">{["Mix any eligible pieces","One soft velvet pouch per piece","One signature GEA bag per order"].map(t=><li key={t} className="flex items-start gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0"/><span className="font-sans text-[12px] leading-relaxed opacity-80">{t}</span></li>)}</ul></div><div className="px-8 pb-8 md:px-10 md:pb-10"><span className="tier-cta-mobile block border border-current py-3.5 text-center font-sans text-[11px] uppercase tracking-[0.2em]">{o.quantity===1?"Find a piece":"Build your selection"}</span></div>
 </Link>)}</div>{variant==="full"&&<p className="mx-auto max-w-[620px] text-center font-sans text-[12px] leading-relaxed text-muted-foreground">Find something that feels like her, with room for your own favorites. Limited-time pricing on eligible 2026 pieces. Shipping and taxes are shown at checkout.</p>}</div>;
};
