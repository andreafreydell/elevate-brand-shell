import {describe,it,expect} from "vitest";
import {retailTotalCents,isRetailJewelry} from "../lib/retailOffer";
describe("approved retail volume tiers",()=>{
 it.each([[0,0],[1,3995],[4,15980],[5,7995],[6,9594],[9,14391],[10,11995],[11,13195],[15,17993],[20,23990]])("prices %i pieces at %i cents",(q,c)=>expect(retailTotalCents(q)).toBe(c));
 it("includes catalog punctuation and excludes legacy memberships",()=>{expect(isRetailJewelry({node:{productType:"Ring."}})).toBe(true);expect(isRetailJewelry({node:{productType:"Membership"}})).toBe(false);expect(isRetailJewelry({node:{productType:"Sunglasses"}})).toBe(false)});
});
