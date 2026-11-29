import {describe,it,expect} from "vitest";
import {stackProgress,stackSavingsCents,eligibleQuantity} from "../lib/retailOffer";

describe("stack progress nudges follow the approved tiers",()=>{
 it("starts with the five-piece invitation",()=>{const p=stackProgress(0);expect(p.target).toBe(5);expect(p.headline).toBe("Any 5 pieces, $15.99 each")});
 it("shows the $40 step from one piece to five",()=>{const p=stackProgress(1);expect(p.piecesToTarget).toBe(4);expect(p.deltaToTargetCents).toBe(4000);expect(p.detail).toBe("5 pieces for just $40.00 more.")});
 it("shows two pieces to five costs five cents more",()=>expect(stackProgress(2).deltaToTargetCents).toBe(5));
 it("tells a four-piece bag the total goes down at five",()=>{const p=stackProgress(4);expect(p.headline).toBe("Add 1 more piece, $15.99 each");expect(p.deltaToTargetCents).toBe(-7985);expect(p.detail).toBe("Your total goes down $79.85 with 5 pieces.")});
 it("says five more pieces for just $40 more at five",()=>{const p=stackProgress(5);expect(p.target).toBe(10);expect(p.deltaToTargetCents).toBe(4000)});
 it("tells a nine-piece bag ten pieces cost less",()=>expect(stackProgress(9).deltaToTargetCents).toBe(-2396));
 it("stops nudging once the best price applies",()=>{const p=stackProgress(11);expect(p.target).toBeNull();expect(p.totalCents).toBe(13195)});
 it.each([[1,0],[4,0],[5,11980],[10,27955],[15,41932]])("%i pieces save %i cents versus single pricing",(q,c)=>expect(stackSavingsCents(q)).toBe(c));
 it("counts only eligible jewelry toward the stack",()=>expect(eligibleQuantity([{product:{node:{productType:"Rings"}},quantity:3},{product:{node:{productType:"Hair"}},quantity:2}])).toBe(3));
});
