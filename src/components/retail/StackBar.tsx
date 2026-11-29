import { useCartStore } from "@/stores/cartStore";
import { eligibleQuantity, money, stackProgress } from "@/lib/retailOffer";

/** Persistent bag summary while browsing: piece count, next price step, one tap to the bag. */
export const StackBar = () => {
  const quantity = useCartStore((state) => eligibleQuantity(state.items));
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);
  const drawerOpen = useCartStore((state) => state.drawerOpen);
  if (quantity === 0 || drawerOpen) return null;
  const progress = stackProgress(quantity);

  return (
    <div className="fixed bottom-5 left-4 right-[4.5rem] z-[70] sm:left-1/2 sm:right-auto sm:w-[520px] sm:-translate-x-1/2">
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="flex w-full items-center gap-3 border border-foreground/80 bg-foreground px-4 py-2.5 text-left text-background shadow-[0_14px_40px_hsl(30_12%_10%_/_0.28)] transition-transform hover:-translate-y-0.5"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center font-serif text-base" style={{ background: "var(--poppy)", color: "#faf4e8" }}>
          {quantity}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-serif text-[14px] leading-tight">{progress.headline}</span>
          <span className="block truncate font-sans text-[10px] text-background/70">
            {progress.target ? progress.detail : `${quantity} pieces · ${money(progress.totalCents)}`}
          </span>
        </span>
        <span className="hidden shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] underline underline-offset-4 sm:inline">View bag</span>
      </button>
    </div>
  );
};
