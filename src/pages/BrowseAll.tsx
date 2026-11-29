import { useSearchParams } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHero } from "@/components/layout/PageHero";
import { ScribbleUnderline } from "@/components/craft/ScribbleUnderline";
import { DiscoveryCatalog, type DiscoveryMode } from "@/components/discovery/DiscoveryCatalog";

const BrowseAll = () => {
  const [searchParams] = useSearchParams();
  const requestedMode = searchParams.get("mode");
  const mode: DiscoveryMode = requestedMode === "gift" || requestedMode === "stack" ? requestedMode : "all";

  return (
    <PageLayout>
      <PageHero
        compact
        headline={mode === "gift" ? <>Find Her <ScribbleUnderline>Style</ScribbleUnderline></>
          : mode === "stack" ? <>Build Your <ScribbleUnderline>Stack</ScribbleUnderline></>
            : <>Browse <ScribbleUnderline>All</ScribbleUnderline></>}
        subtitle={mode === "gift"
          ? "A piece of her personality. Find jewelry that feels like her."
          : mode === "stack"
            ? "One piece, then another. A combination that feels like you."
            : "The GEA collection — every available piece, ready to explore."}
      />
      <DiscoveryCatalog mode={mode} />
    </PageLayout>
  );
};

export default BrowseAll;
