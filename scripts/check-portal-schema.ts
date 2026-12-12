/**
 * Self-check for the agent portal: every record written in lib/site must pass
 * through the portal's save rules unchanged. If this fails, a field is missing
 * from lib/portal/schema.ts and the first save in the portal would drop it.
 *
 * Run: JITI_ALIAS='{"@":"."}' npx jiti scripts/check-portal-schema.ts
 */
import assert from "node:assert/strict";
import { COLLECTIONS, cleanCollection, type Item } from "../lib/portal/schema";
import { defaultCatalog } from "../lib/site/catalog";

const catalog = defaultCatalog();
// Worked out from the riyal price whenever the catalog is applied, so not saved.
const DERIVED: Record<string, string[]> = { ziaraat: ["pricePerPerson"] };

for (const c of COLLECTIONS) {
  const before = (catalog[c.key] as unknown as Item[]).map((item) => {
    const copy = { ...item };
    for (const k of DERIVED[c.key] ?? []) delete copy[k];
    return copy;
  });
  const after = cleanCollection(c, before, before);
  assert.deepEqual(
    after,
    before,
    `${c.key}: the portal would change this data on save`,
  );
  console.log(`ok ${c.key} (${before.length})`);
}
