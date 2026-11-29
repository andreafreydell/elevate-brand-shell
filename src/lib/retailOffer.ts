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
