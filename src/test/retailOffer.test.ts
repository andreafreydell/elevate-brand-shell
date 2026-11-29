import {describe,it,expect} from "vitest";
import {retailTotalCents,isRetailJewelry,matchesRetailCart,retailCartQuote} from "../lib/retailOffer";
describe("approved retail volume tiers",()=>{
 it.each([[0,0],[1,3995],[4,15980],[5,7995],[6,9594],[9,14391],[10,11995],[11,13195],[15,17993],[20,23990]])("prices %i pieces at %i cents",(q,c)=>expect(retailTotalCents(q)).toBe(c));
 it("includes catalog punctuation and excludes legacy memberships",()=>{expect(isRetailJewelry({node:{productType:"Ring."}})).toBe(true);expect(isRetailJewelry({node:{productType:"Membership"}})).toBe(false);expect(isRetailJewelry({node:{productType:"Sunglasses"}})).toBe(false)});
});

describe("checkout identity verification",()=>{
 const items=[{lineId:"a",variantId:"v1",quantity:5}];
 it("rejects different products with equal quantities",()=>expect(matchesRetailCart(items,[{id:"a",quantity:5,merchandise:{id:"v2"}}],5)).toBe(false));
 it("rejects subscription allocations",()=>expect(matchesRetailCart(items,[{id:"a",quantity:5,merchandise:{id:"v1"},sellingPlanAllocation:{}}],5)).toBe(false));
 it("requires all remote lines",()=>expect(matchesRetailCart(items,[{id:"a",quantity:5,merchandise:{id:"v1"}},{id:"b",quantity:1,merchandise:{id:"v2"}}],6)).toBe(false));
 it("accepts the exact retail cart",()=>expect(matchesRetailCart(items,[{id:"a",quantity:5,merchandise:{id:"v1"}}],5)).toBe(true));
 it("does not discount ineligible products",()=>expect(retailCartQuote([{product:{node:{productType:"Ring"}},quantity:5,price:{amount:"59.99"}},{product:{node:{productType:"Hair"}},quantity:1,price:{amount:"20"}}])).toBe(9995));
});
