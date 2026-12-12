import { randomBytes } from "crypto";
import { promises as fs } from "fs";
import { NextResponse } from "next/server";
import {
  addAgent,
  changeOwnPassword,
  createOwner,
  endSession,
  getAgent,
  listAgents,
  publicAgent,
  removeAgent,
  setPassword,
  signIn,
  startSession,
  underLimit,
  type Agent,
} from "@/lib/portal/auth";
import { collectionItems, saveCollection, saveSarRate } from "@/lib/portal/catalog-store";
import { dataPath } from "@/lib/portal/files";
import {
  InputError,
  cleanCollection,
  collectionFor,
  type Item,
} from "@/lib/portal/schema";

const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status });
const MAX_UPLOAD = 6 * 1024 * 1024;

/** The real type of an image, from its first bytes (never from the name or the browser's say-so). */
function imageType(b: Buffer): "jpg" | "png" | "webp" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (
    b
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  )
    return "png";
  if (
    b.subarray(0, 4).toString() === "RIFF" &&
    b.subarray(8, 12).toString() === "WEBP"
  )
    return "webp";
  return null;
}

async function upload(request: Request) {
  const file = (await request.formData()).get("file");
  if (!(file instanceof File))
    throw new InputError("Choose an image to upload.");
  if (file.size > MAX_UPLOAD)
    throw new InputError(
      "That image is over 6 MB. Save a smaller copy and try again.",
    );
  const bytes = Buffer.from(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type) throw new InputError("Upload a JPG, PNG or WebP image.");
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${type}`;
  await fs.mkdir(dataPath("uploads"), { recursive: true });
  await fs.writeFile(dataPath("uploads", name), bytes);
  return json({ path: `/uploads/${name}` });
}

async function agents(body: Item, me: Agent) {
  if (me.role !== "owner")
    return json({ error: "Only the owner can manage agents." }, 403);
  if (body.op === "add") await addAgent(body);
  else if (body.op === "remove") await removeAgent(String(body.id), me);
  else if (body.op === "reset")
    await setPassword(String(body.id), body.password);
  else return json({ error: "Unknown request." }, 400);
  return json({ agents: (await listAgents()).map(publicAgent) });
}

async function handle(action: string, request: Request) {
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";

  if (action === "login" || action === "setup") {
    if (!underLimit(`${action}:${ip}`, 8, 10 * 60_000))
      return json(
        { error: "Too many tries. Wait ten minutes and try again." },
        429,
      );
    const body = (await request.json()) as Item;
    const agent =
      action === "setup"
        ? await createOwner(body)
        : await signIn(String(body.email ?? ""), String(body.password ?? ""));
    if (!agent)
      return json(
        { error: "That email and password don't match an agent account." },
        401,
      );
    await startSession(agent);
    return json({ ok: true });
  }

  if (action === "logout") {
    await endSession();
    return json({ ok: true });
  }

  const me = await getAgent();
  if (!me)
    return json({ error: "Your session has ended. Sign in again." }, 401);

  if (action === "upload") return upload(request);
  const body = (await request.json()) as Item;

  if (action === "catalog") {
    const collection = collectionFor(String(body.key));
    if (!collection) return json({ error: "Unknown service." }, 400);
    const items = cleanCollection(
      collection,
      body.items,
      (await collectionItems(collection.key)) as Item[],
    );
    await saveCollection(collection.key, items as never);
    return json({ items });
  }
  if (action === "rate") {
    const rate = Number(body.sarToPkr);
    if (!(rate >= 1 && rate <= 1000)) throw new InputError("Enter the rupees for one riyal, for example 76.");
    await saveSarRate(Math.round(rate * 100) / 100);
    return json({ ok: true });
  }
  if (action === "password") {
    // The new hash changes the session signature, so sign this browser back in.
    await startSession(await changeOwnPassword(me, body.current, body.next));
    return json({ ok: true });
  }
  if (action === "agents") return agents(body, me);
  return json({ error: "Unknown request." }, 404);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  try {
    return await handle((await params).action, request);
  } catch (err) {
    if (err instanceof InputError) return json({ error: err.message }, 400);
    if (err instanceof SyntaxError)
      return json({ error: "Invalid request." }, 400);
    console.error("[portal]", err);
    return json({ error: "Something went wrong on our side. Try again." }, 500);
  }
}
