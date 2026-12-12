"use client";

import { applyCatalog, type Catalog } from "@/lib/site/catalog";

/**
 * Gives the browser (and the server render of client components) the service
 * data agents saved in the portal. It runs before its children render, so they
 * read the saved rates from the first paint.
 */
export default function CatalogSync({ saved, version, children }: { saved: Catalog; version: string; children: React.ReactNode }) {
  applyCatalog(saved, version);
  return children;
}
