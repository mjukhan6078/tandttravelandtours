import CatalogSync from "@/components/site/CatalogSync";
import { syncCatalog } from "@/lib/portal/catalog-store";
import TopBar from "@/components/TopBar";
import FloatingActions from "@/components/site/FloatingActions";
import { InquireProvider } from "@/components/site/InquireContext";
import InquirePanel from "@/components/site/InquirePanel";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";

// Prices and packages are edited in the agent portal, so every page reads them per request.
export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { saved, version } = await syncCatalog();
  return (
    <CatalogSync saved={saved} version={version}>
      <InquireProvider>
        <TopBar />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingActions />
        <InquirePanel />
      </InquireProvider>
    </CatalogSync>
  );
}
