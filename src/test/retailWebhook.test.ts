import {describe,it,expect} from "vitest";
import {isRentalLineItem,isRetailLineItem} from "../../supabase/functions/_shared/shopifyLineItems";
describe("retail orders preserve legacy rental handling",()=>{
 const ids=new Set(["123"]);
 it("retail marked line does not reserve rental stock",()=>{const line={id:1,variant_id:123,properties:[{name:"gea_purchase_mode",value:"retail"}]};expect(isRetailLineItem(line)).toBe(true);expect(isRentalLineItem(line,ids)).toBe(false)});
 it("unmarked legacy line retains rental classification",()=>expect(isRentalLineItem({id:1,variant_id:123},ids)).toBe(true));
 it("unrelated properties cannot bypass legacy handling",()=>expect(isRentalLineItem({id:1,variant_id:123,properties:[{name:"note",value:"retail"}]},ids)).toBe(true));
});
