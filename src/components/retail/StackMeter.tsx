import { money, stackProgress } from "@/lib/retailOffer";

const STOPS = [
  { at: 1, label: "1", price: "$39.95" },
  { at: 5, label: "5", price: "$15.99 ea" },
  { at: 10, label: "10", price: "~$12 ea" },
];

/**
 * Live stack progress: where the bag sits on the approved price ladder and what
 * the next piece does to the total. All figures come from retailOffer.ts.
 */
export const StackMeter = ({ quantity, compact = false, tone = "light", showSavings = true }: { quantity: number; compact?: boolean; tone?: "light" | "dark"; showSavings?: boolean }) => {
  const progress = stackProgress(quantity);
  const fill = Math.min(quantity, 10) / 10;
  const muted = tone === "dark" ? "text-background/70" : "text-muted-foreground";
  const track = tone === "dark" ? "bg-background/20" : "bg-foreground/10";

  return (
    <div className="font-sans" aria-live="polite">
      <div className="flex items-baseline justify-between gap-3">
        <p className={`font-serif ${compact ? "text-[15px]" : "text-base md:text-lg"} leading-snug`}>{progress.headline}</p>
        {showSavings && progress.savingsCents > 0 && (
          <p className="shrink-0 text-[11px] tracking-[0.04em]" style={{ color: tone === "dark" ? "var(--rose)" : "var(--poppy-deep)" }}>
            Saving {money(progress.savingsCents)}
          </p>
        )}
      </div>
      <p className={`mt-1 text-[11px] leading-relaxed ${muted}`}>{progress.detail}</p>

      <div className={`relative ${compact ? "mt-3" : "mt-4"} h-[3px] ${track}`} role="presentation">
        <div className="absolute inset-y-0 left-0 transition-[width] duration-500 ease-out" style={{ width: `${fill * 100}%`, background: "var(--poppy)" }} />
        {STOPS.slice(1).map((stop) => (
          <span
            key={stop.at}
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border"
            style={{
              left: `${(stop.at / 10) * 100}%`,
              background: quantity >= stop.at ? "var(--poppy)" : tone === "dark" ? "hsl(var(--foreground))" : "hsl(var(--background))",
              borderColor: quantity >= stop.at ? "var(--poppy-deep)" : "currentColor",
            }}
          />
        ))}
      </div>
      {!compact && (
        <div className={`relative mt-2.5 h-4 text-[10px] tracking-[0.08em] ${muted}`}>
          {STOPS.map((stop) => (
            <span
              key={stop.at}
              className={`absolute whitespace-nowrap ${stop.at === 1 ? "left-0" : stop.at === 10 ? "right-0" : "-translate-x-1/2"} ${quantity >= stop.at && (stop.at !== 1 || quantity < 5) ? "text-current font-medium" : ""}`}
              style={stop.at === 5 ? { left: "50%" } : undefined}
            >
              {stop.label} · {stop.price}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
