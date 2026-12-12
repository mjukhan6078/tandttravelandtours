import { Building2, CarFront, FileCheck, Landmark, MessageSquareQuote, Package, Plane, PlaneTakeoff, Route, type LucideIcon } from "lucide-react";
import type { CatalogKey } from "@/lib/site/catalog";

/** Kept out of the client-only shell so server pages can use it too. */
export const COLLECTION_ICONS: Record<CatalogKey, LucideIcon> = {
  packages: Package,
  hotels: Building2,
  routes: Route,
  vehicles: CarFront,
  ziaraat: Landmark,
  visa: FileCheck,
  airports: PlaneTakeoff,
  airlines: Plane,
  reviews: MessageSquareQuote,
};
