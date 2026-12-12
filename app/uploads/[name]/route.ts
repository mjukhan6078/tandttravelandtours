import { promises as fs } from "fs";
import { dataPath, isMissing } from "@/lib/portal/files";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

/** Images agents upload in the portal (flyers, hotel photos), kept on the data volume. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  // Only the names the upload handler creates, so no path can leave the folder.
  const ext = /^[a-z0-9]+-[a-f0-9]+\.(jpg|png|webp)$/.exec(name)?.[1];
  if (!ext) return new Response("Not found", { status: 404 });
  try {
    const bytes = await fs.readFile(dataPath("uploads", name));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": TYPES[ext],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    if (isMissing(err)) return new Response("Not found", { status: 404 });
    throw err;
  }
}
