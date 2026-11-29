import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters, applyFilters, type FilterState } from "@/components/ProductFilters";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { loadEligibleCatalog } from "@/lib/eligibleCatalog";
import { getCatalogStyles, getProductStyles, matchesProductStyle, normalizeStyleValue } from "@/lib/discoveryStyles";
import { type ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { eligibleQuantity } from "@/lib/retailOffer";
import { StackMeter } from "@/components/retail/StackMeter";
import { StackBar } from "@/components/retail/StackBar";

export type DiscoveryMode = "gift" | "stack" | "all";
const EMPTY_FILTERS: FilterState = {
  color: "", style: "", occasion: "", material: "", accentColor: "", stackingRole: "", sort: "",
};
const DISPLAY_PAGE_SIZE = 48;

/**
 * One cover image per style, taken from real catalog products whose outfit_style
 * lists that style. Prefers a product that leads with the style and avoids
 * reusing the same piece across tiles.
 */
function styleCovers(products: ShopifyProduct[], styles: Array<{ value: string }>): Map<string, string> {
  const covers = new Map<string, string>();
  const used = new Set<string>();
  const imageOf = (product: ShopifyProduct) => product.node.images.edges[0]?.node.url;
  for (const { value } of styles) {
    const withStyle = products.filter((product) => imageOf(product) && !used.has(product.node.id) && matchesProductStyle(product, value));
    const lead = withStyle.find((product) => normalizeStyleValue(getProductStyles(product)[0] ?? "") === value) ?? withStyle[0];
    if (!lead) continue;
    used.add(lead.node.id);
    try {
      const url = new URL(imageOf(lead)!);
      url.searchParams.set("width", "320");
      covers.set(value, url.toString());
    } catch {
      covers.set(value, imageOf(lead)!);
    }
  }
  return covers;
}

export function DiscoveryCatalog({ mode }: { mode: DiscoveryMode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedStyle = normalizeStyleValue(searchParams.get("style") ?? "");
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [visibleCount, setVisibleCount] = useState(DISPLAY_PAGE_SIZE);
  const catalog = useQuery({
    queryKey: ["discovery", "eligible-catalog", 1],
    queryFn: ({ signal }) => loadEligibleCatalog({ signal }),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
  const products = useMemo(() => catalog.data ?? [], [catalog.data]);
  const styles = useMemo(() => getCatalogStyles(products), [products]);
  const covers = useMemo(() => styleCovers(products, styles), [products, styles]);
  const stackQuantity = useCartStore((state) => eligibleQuantity(state.items));
  const matching = useMemo(
    () => applyFilters(products.filter((product) => matchesProductStyle(product, selectedStyle)), filters),
    [products, selectedStyle, filters],
  );

  const selectStyle = (style: string) => {
    const next = new URLSearchParams(searchParams);
    if (style) next.set("style", style);
    else next.delete("style");
    setSearchParams(next, { replace: true });
    setVisibleCount(DISPLAY_PAGE_SIZE);
  };
  const clearFilters = () => {
    setFilters(EMPTY_FILTERS);
    selectStyle("");
  };
  const modeHref = (nextMode: DiscoveryMode) => {
    const next = new URLSearchParams(searchParams);
    if (nextMode === "all") next.delete("mode");
    else next.set("mode", nextMode);
    return `/browse${next.size ? `?${next.toString()}` : ""}`;
  };
  const hasFilters = selectedStyle || Object.values(filters).some((value) => value && value !== "default");

  return (
    <section className="max-w-[1400px] mx-auto px-6 py-10 md:py-16" aria-label="Discover the collection">
      <nav aria-label="Ways to browse" className="flex flex-wrap gap-x-6 gap-y-3 border-b border-border pb-5 mb-10">
        {([
          ["all", "Browse All"],
          ["gift", "Find Her Style"],
          ["stack", "Build Your Stack"],
        ] as const).map(([value, label]) => (
          <Link
            key={value}
            to={modeHref(value)}
            aria-current={mode === value ? "page" : undefined}
            className={`text-[11px] tracking-[0.15em] uppercase font-sans pb-1 border-b transition-colors ${mode === value ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {label}
          </Link>
        ))}
      </nav>

      {catalog.isPending ? (
        <div role="status" aria-live="polite">
          <p className="text-sm text-muted-foreground mb-6">Loading the full collection…</p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="aspect-square w-full" />)}
          </div>
        </div>
      ) : catalog.isError ? (
        <div role="alert" className="text-center py-16 space-y-5">
          <h2 className="font-serif text-2xl">The collection couldn’t finish loading.</h2>
          <p className="text-sm text-muted-foreground">Please try again to see all available pieces.</p>
          <Button variant="outline" onClick={() => catalog.refetch()} disabled={catalog.isFetching}>
            {catalog.isFetching ? "Loading…" : "Try Again"}
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <div className="grid gap-6 md:grid-cols-[1fr_minmax(300px,380px)] md:items-end">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
                  {mode === "gift" ? "A little like her" : mode === "stack" ? "Make it your own" : "The Collection"}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl mb-3">
                  {mode === "gift" ? "Start with her style" : mode === "stack" ? "Start with your style" : "Explore by style"}
                </h2>
                <p className="text-sm text-muted-foreground max-w-xl">
                  {mode === "gift"
                    ? "Pick the style that sounds like her. Every piece mixes into the same offer."
                    : mode === "stack"
                      ? "Choose a starting point, then layer. Any 5 pieces are $15.99 each."
                      : "Follow a style you love, or discover every available piece."}
                </p>
              </div>
              <div className="border border-border bg-card px-4 py-4">
                <StackMeter quantity={stackQuantity} />
              </div>
            </div>

            <div
              className="-mx-6 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-3 md:mx-0 md:scroll-px-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0"
              role="group"
              aria-label="Style"
            >
              {[{ value: "", label: "All styles", count: products.length }, ...styles].map(({ value, label, count }) => {
                const active = selectedStyle === value;
                const cover = value ? covers.get(value) : undefined;
                return (
                  <button
                    type="button"
                    key={value || "all"}
                    aria-pressed={active}
                    onClick={() => selectStyle(value)}
                    className={`group w-[112px] shrink-0 snap-start text-left md:w-auto ${active ? "" : "opacity-90 hover:opacity-100"}`}
                  >
                    <span
                      className={`relative block aspect-[4/5] overflow-hidden border ${active ? "border-foreground" : "border-border"}`}
                      style={active ? { boxShadow: "3px 3px 0 var(--poppy)" } : undefined}
                    >
                      {cover ? (
                        <img src={cover} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-foreground px-2 text-center font-serif text-lg text-background">
                          {value ? label : "Every piece"}
                        </span>
                      )}
                    </span>
                    <span className={`mt-2 block font-sans text-[11px] leading-tight ${active ? "text-foreground font-medium" : "text-foreground/80"}`}>{label}</span>
                    <span className="block font-sans text-[10px] text-muted-foreground">{count} pieces</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="-mx-6">
            <ProductFilters
              products={products}
              filters={filters}
              hiddenFilters={["style"]}
              onChange={(next) => {
                setFilters(next);
                setVisibleCount(DISPLAY_PAGE_SIZE);
              }}
            />
          </div>
          <div className="flex items-center justify-between gap-4 py-6">
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {matching.length} {matching.length === 1 ? "piece" : "pieces"}
            </p>
            {hasFilters && <button type="button" className="cta-underline" onClick={clearFilters}>View all pieces</button>}
          </div>

          {matching.length ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-[1px] bg-border">
              {matching.slice(0, visibleCount).map((product, index) => (
                <div key={product.node.id} className="bg-background p-3 sm:p-6">
                  <ProductCard product={product} priority={index < 6} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-4">
              <h3 className="font-serif text-2xl">
                {products.length ? "No pieces match this combination." : "New pieces are on their way."}
              </h3>
              <p className="text-sm text-muted-foreground">
                {products.length ? "Try another style or view the full collection." : "Please check back to explore the collection."}
              </p>
              {hasFilters && <button type="button" className="cta-underline" onClick={clearFilters}>Clear filters</button>}
            </div>
          )}
          {visibleCount < matching.length && (
            <div className="flex justify-center pt-12">
              <Button variant="outline" size="lg" onClick={() => setVisibleCount((count) => count + DISPLAY_PAGE_SIZE)}>
                Load More Pieces
              </Button>
            </div>
          )}
        </>
      )}
      <StackBar />
    </section>
  );
}
