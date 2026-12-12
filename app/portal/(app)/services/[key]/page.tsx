import { notFound } from "next/navigation";
import CollectionEditor from "@/components/portal/CollectionEditor";
import { requireAgent } from "@/lib/portal/auth";
import { collectionItems } from "@/lib/portal/catalog-store";
import { collectionFor, type Item } from "@/lib/portal/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  return { title: collectionFor((await params).key)?.label ?? "Service" };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  await requireAgent();
  const collection = collectionFor((await params).key);
  if (!collection) notFound();
  const [items, routes] = await Promise.all([
    collectionItems(collection.key),
    collectionItems("routes"),
  ]);
  const lookups = {
    routes: routes.map((r) => ({ value: r.id, label: `${r.from} to ${r.to}` })),
  };
  // The key remounts the editor when the agent switches service, so no draft carries over.
  return (
    <CollectionEditor
      key={collection.key}
      collectionKey={collection.key}
      initial={items as unknown as Item[]}
      lookups={lookups}
    />
  );
}
