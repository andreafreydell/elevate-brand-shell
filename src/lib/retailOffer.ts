/** Approved retail offer, 2026-11-29. Integer cents preserve the exact ten-piece price. */
export const RETAIL_OFFERS = [
 {quantity:1,totalCents:3995,name:"One beautiful piece",unitLabel:"$39.95 per piece",description:"A thoughtful gift, or a favorite for yourself."},
 {quantity:5,totalCents:7995,name:"A few gifts. A few favorites.",unitLabel:"$15.99 per piece",description:"Mix gifts and the pieces for your own stack."},
 {quantity:10,totalCents:11995,name:"Your whole gift list",unitLabel:"About $12 per piece",description:"Our best value. More to give, more room to stack."},
] as const;
export function retailTotalCents(quantity:number):number {
 const q=Math.max(0,Math.floor(quantity));
 return q>=10 ? Math.round(q*11995/10) : q>=5 ? q*1599 : q*3995;
}
export const money=(cents:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(cents/100);
export function isRetailJewelry(product:{node:{productType?:string}}):boolean {
 return /^(earrings?|necklaces?|rings?|bracelets?|charms?|pendants?|anklets?|brooch(?:es)?|watch(?:es)?)$/i.test(product.node.productType?.trim().replace(/[.]+$/,"")||"");
}

export function retailCartQuote(items:ReadonlyArray<{product:{node:{productType?:string}};quantity:number;price:{amount:string}}>):number {
 const q=items.filter(i=>isRetailJewelry(i.product)).reduce((n,i)=>n+i.quantity,0);
 return retailTotalCents(q)+items.filter(i=>!isRetailJewelry(i.product)).reduce((n,i)=>n+Math.round(Number(i.price.amount)*100)*i.quantity,0);
}
export function matchesRetailCart(items:ReadonlyArray<{lineId:string|null;variantId:string;quantity:number}>,lines:ReadonlyArray<{id:string;quantity:number;merchandise:{id:string};sellingPlanAllocation?:unknown}>,totalQuantity:number):boolean {
 if(items.length!==lines.length || new Set(lines.map(l=>l.id)).size!==lines.length) return false;
 return items.reduce((n,i)=>n+i.quantity,0)===totalQuantity && items.every(i=>lines.some(l=>l.id===i.lineId && l.merchandise.id===i.variantId && l.quantity===i.quantity && !l.sellingPlanAllocation));
}

export const SINGLE_PIECE_CENTS=3995;
export const TIER_MILESTONES=[5,10] as const;

/** Value already earned versus paying the single-piece price for every eligible piece. */
export function stackSavingsCents(quantity:number):number {
 const q=Math.max(0,Math.floor(quantity));
 return q*SINGLE_PIECE_CENTS-retailTotalCents(q);
}

export interface StackProgress {
 quantity:number;
 totalCents:number;
 savingsCents:number;
 /** Next tier milestone, or null once the best price applies. */
 target:number|null;
 piecesToTarget:number;
 /** Total change if the shopper reaches the next milestone; negative means the total goes down. */
 deltaToTargetCents:number;
 headline:string;
 detail:string;
}

/** Tier-aware nudge copy derived only from the approved integer-cent price table. */
export function stackProgress(quantity:number):StackProgress {
 const q=Math.max(0,Math.floor(quantity));
 const totalCents=retailTotalCents(q);
 const savingsCents=stackSavingsCents(q);
 const target=q<5?5:q<10?10:null;
 if(target===null) return {quantity:q,totalCents,savingsCents,target,piecesToTarget:0,deltaToTargetCents:0,
  headline:"Best price unlocked",detail:"About $12 a piece. Every piece you add keeps this price."};
 const piecesToTarget=target-q;
 const deltaToTargetCents=retailTotalCents(target)-totalCents;
 const unit=target===5?"$15.99 each":"about $12 each";
 const more=`${piecesToTarget} more ${piecesToTarget===1?"piece":"pieces"}`;
 const headline=q===0?`Any 5 pieces, ${unit}`:`Add ${more}, ${unit}`;
 const detail=q===0
  ? "Mix gifts and your own favorites. The price follows your piece count."
  : deltaToTargetCents<0
   ? `Your total goes down ${money(-deltaToTargetCents)} with ${target} pieces.`
   : deltaToTargetCents===0
    ? `${target} pieces cost the same as your bag today.`
    : `${target} pieces for just ${money(deltaToTargetCents)} more.`;
 return {quantity:q,totalCents,savingsCents,target,piecesToTarget,deltaToTargetCents,headline,detail};
}

export function eligibleQuantity(items:ReadonlyArray<{product:{node:{productType?:string}};quantity:number}>):number {
 return items.filter(i=>isRetailJewelry(i.product)).reduce((n,i)=>n+i.quantity,0);
}
