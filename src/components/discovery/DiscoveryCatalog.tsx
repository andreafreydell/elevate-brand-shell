import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters, applyFilters, type FilterState } from "@/components/ProductFilters";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { loadEligibleCatalog } from "@/lib/eligibleCatalog";
import { getCatalogStyles, matchesProductStyle, normalizeStyleValue } from "@/lib/discoveryStyles";

export type DiscoveryMode = "gift" | "stack" | "all";
const EMPTY_FILTERS: FilterState = {
  color: "", style: "", occasion: "", material: "", accentColor: "", stackingRole: "", sort: "",
};
const DISPLAY_PAGE_SIZE = 48;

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
  const products = catalog.data ?? [];
  const styles = useMemo(() => getCatalogStyles(products), [products]);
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
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
              {mode === "gift" ? "A little like her" : mode === "stack" ? "Make it your own" : "The Collection"}
            </p>
            <h2 className="font-serif text-2xl md:text-3xl mb-3">
              {mode === "gift" ? "Start with her style" : mode === "stack" ? "Start with your style" : "Explore by style"}
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              {mode === "gift"
                ? "Choose a style that feels like her, then explore the pieces."
                : mode === "stack"
                  ? "Choose a starting point. Mix any pieces you love and add them to your bag."
                  : "Follow a style you love, or discover every available piece."}
            </p>
            <div className="flex flex-wrap gap-2 mt-6" role="group" aria-label="Style">
              <button
                type="button"
                aria-pressed={!selectedStyle}
                onClick={() => selectStyle("")}
                className={`border px-4 py-2 text-xs transition-colors ${!selectedStyle ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:bg-secondary"}`}
              >
                All styles
              </button>
              {styles.map(({ value, label, count }) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={selectedStyle === value}
                  onClick={() => selectStyle(value)}
                  className={`border px-4 py-2 text-xs transition-colors ${selectedStyle === value ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:bg-secondary"}`}
                >
                  {label} <span className="ml-1 opacity-60">({count})</span>
                </button>
              ))}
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
    </section>
  );
}
