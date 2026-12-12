import { promises as fs } from "fs";
import {
  applyCatalog,
  defaultCatalog,
  type Catalog,
  type CatalogData,
  type CatalogKey,
} from "@/lib/site/catalog";
import { dataPath, isMissing, updateJson } from "./files";

const FILE = dataPath("catalog.json");

/**
 * The edits agents have saved. An unreadable file falls back to the built-in
 * data, so a bad save can never take the public site down.
 * shortcut: reads and parses the file on every request; cache by mtime if it grows past a few hundred KB.
 */
export async function loadCatalog(): Promise<{
  saved: Catalog;
  version: string;
}> {
  try {
    const [raw, stat] = await Promise.all([
      fs.readFile(FILE, "utf8"),
      fs.stat(FILE),
    ]);
    return { saved: JSON.parse(raw) as Catalog, version: String(stat.mtimeMs) };
  } catch (err) {
    if (!isMissing(err))
      console.error(
        "[catalog] .data/catalog.json is unreadable; showing built-in data",
        err,
      );
    return { saved: {}, version: "built-in" };
  }
}

/** Makes this server process use the saved edits. Call before reading any lib/site data. */
export async function syncCatalog() {
  const catalog = await loadCatalog();
  applyCatalog(catalog.saved, catalog.version);
  return catalog;
}

export async function collectionItems<K extends CatalogKey>(
  key: K,
): Promise<CatalogData[K]> {
  const { saved } = await loadCatalog();
  return (saved[key] ?? defaultCatalog()[key]) as CatalogData[K];
}

export async function saveSarRate(sarToPkr: number) {
  await updateJson<Catalog>(FILE, {}, (saved) => ({ ...saved, sarToPkr }));
  await syncCatalog();
}

/** shortcut: replaces the whole collection, so two agents saving the same list at once means the last save wins. */
export async function saveCollection<K extends CatalogKey>(
  key: K,
  items: CatalogData[K],
) {
  await updateJson<Catalog>(FILE, {}, (saved) => ({ ...saved, [key]: items }));
  await syncCatalog();
}
