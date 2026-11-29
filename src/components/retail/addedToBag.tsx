import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import { eligibleQuantity, isRetailJewelry } from "@/lib/retailOffer";
import { StackMeter } from "@/components/retail/StackMeter";

/** Confirms an add with the live stack nudge and a direct path to the bag. */
export function showAddedToBag({ title, imageUrl, productType }: { title: string; imageUrl?: string; productType?: string }) {
  const { items, setDrawerOpen } = useCartStore.getState();
  const quantity = eligibleQuantity(items);
  const eligible = isRetailJewelry({ node: { productType } });

  toast.custom(
    (id) => (
      <div className="w-[min(92vw,380px)] border border-border bg-background p-4 text-foreground shadow-[0_18px_50px_hsl(30_12%_10%_/_0.18)]">
        <div className="flex items-center gap-3">
          {imageUrl && (
            <img src={imageUrl} alt="" className="h-12 w-12 shrink-0 border border-border object-cover" />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-sans text-[9px] uppercase tracking-[0.25em] text-muted-foreground">Added to your bag ✿</p>
            <p className="truncate font-serif text-sm">{title}</p>
          </div>
        </div>
        {eligible && (
          <div className="mt-3 border-t border-border pt-3">
            <StackMeter quantity={quantity} compact />
          </div>
        )}
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => toast.dismiss(id)}
            className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Keep browsing
          </button>
          <button
            type="button"
            onClick={() => {
              toast.dismiss(id);
              setDrawerOpen(true);
            }}
            className="border px-5 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#faf4e8]"
            style={{ background: "var(--poppy)", borderColor: "var(--poppy-deep)" }}
          >
            View bag
          </button>
        </div>
      </div>
    ),
    { position: "top-center", duration: 5000 },
  );
}
