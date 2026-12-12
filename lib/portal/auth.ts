/**
 * Agent accounts and sign-in for the portal.
 *
 * Accounts live in .data/portal/agents.json with scrypt password hashes. A
 * session is a signed cookie (agent id, expiry, HMAC); the signature includes
 * the password hash, so changing or resetting a password signs that agent out
 * everywhere, and removing an agent ends their session at once.
 */
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { dataPath, isMissing, readJson, updateJson } from "./files";
import { InputError } from "./schema";

export type Role = "owner" | "agent";
export type Agent = {
  id: string;
  name: string;
  email: string;
  role: Role;
  salt: string;
  hash: string;
  createdAt: string;
};
export type PublicAgent = Pick<
  Agent,
  "id" | "name" | "email" | "role" | "createdAt"
>;

const AGENTS = dataPath("portal", "agents.json");
const SECRET = dataPath("portal", "secret");
const SETUP = dataPath("portal", "setup-code");
const COOKIE = "tt_agent";
const WEEK = 60 * 60 * 24 * 7;
export const MIN_PASSWORD = 10;

export const publicAgent = ({
  id,
  name,
  email,
  role,
  createdAt,
}: Agent): PublicAgent => ({ id, name, email, role, createdAt });
export const listAgents = () => readJson<Agent[]>(AGENTS, []);

function hashPassword(
  password: string,
  salt = randomBytes(16).toString("hex"),
) {
  return { salt, hash: scryptSync(password, salt, 64).toString("hex") };
}

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Hashes even when there's no such agent, so the reply time doesn't reveal which emails exist. */
function passwordMatches(agent: Agent | undefined, password: string) {
  const { hash } = hashPassword(password, agent?.salt ?? "0".repeat(32));
  return !!agent && same(hash, agent.hash);
}

/** Created on first use and kept on the data volume, so sessions survive a redeploy. */
async function secret(): Promise<string> {
  try {
    return await fs.readFile(SECRET, "utf8");
  } catch (err) {
    if (!isMissing(err)) throw err;
  }
  await fs.mkdir(path.dirname(SECRET), { recursive: true });
  try {
    await fs.writeFile(SECRET, randomBytes(32).toString("hex"), {
      mode: 0o600,
      flag: "wx",
    });
  } catch {
    // Another request created it first.
  }
  return fs.readFile(SECRET, "utf8");
}

const sign = async (agent: Agent, expires: string) =>
  createHmac("sha256", await secret())
    .update(`${agent.id}.${expires}.${agent.hash}`)
    .digest("hex");

export async function startSession(agent: Agent) {
  const expires = String(Date.now() + WEEK * 1000);
  (await cookies()).set(
    COOKIE,
    `${agent.id}.${expires}.${await sign(agent, expires)}`,
    {
      httpOnly: true,
      // Strict: the cookie is never sent on a request that starts from another site.
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: WEEK,
    },
  );
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function getAgent(): Promise<Agent | null> {
  const [id, expires, signature] = (
    (await cookies()).get(COOKIE)?.value ?? ""
  ).split(".");
  if (!id || !signature || !(Number(expires) > Date.now())) return null;
  const agent = (await listAgents()).find((a) => a.id === id);
  return agent && same(signature, await sign(agent, expires)) ? agent : null;
}

/** For pages: sends anyone who isn't signed in to the login screen. */
export async function requireAgent(): Promise<Agent> {
  const agent = await getAgent();
  if (!agent) redirect("/portal/login");
  return agent;
}

const attempts = new Map<string, { count: number; resetAt: number }>();

/** True while `key` is under `max` tries per window. */
export function underLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}

export async function signIn(
  email: string,
  password: string,
): Promise<Agent | null> {
  const agent = (await listAgents()).find(
    (a) => a.email === email.trim().toLowerCase(),
  );
  return passwordMatches(agent, password) ? agent! : null;
}

function checkPassword(password: unknown): string {
  const p = String(password ?? "");
  if (p.length < MIN_PASSWORD || p.length > 200)
    throw new InputError(
      `Use a password of at least ${MIN_PASSWORD} characters.`,
    );
  return p;
}

function newAgent(
  input: { name?: unknown; email?: unknown; password?: unknown },
  role: Role,
  existing: Agent[],
): Agent {
  const name = String(input.name ?? "")
    .replace(/\s+/g, " ")
    .trim();
  const email = String(input.email ?? "")
    .trim()
    .toLowerCase();
  if (name.length < 2 || name.length > 80)
    throw new InputError("Enter the agent's full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    throw new InputError("Enter a valid email address.");
  if (existing.some((a) => a.email === email))
    throw new InputError("An agent with that email already exists.");
  return {
    id: `ag_${randomBytes(8).toString("hex")}`,
    name,
    email,
    role,
    ...hashPassword(checkPassword(input.password)),
    createdAt: new Date().toISOString(),
  };
}

export async function addAgent(input: {
  name?: unknown;
  email?: unknown;
  password?: unknown;
  role?: unknown;
}) {
  let created!: Agent;
  await updateJson<Agent[]>(AGENTS, [], (list) => {
    created = newAgent(input, input.role === "owner" ? "owner" : "agent", list);
    return [...list, created];
  });
  return created;
}

export async function removeAgent(id: string, by: Agent) {
  if (id === by.id) throw new InputError("You can't remove your own account.");
  await updateJson<Agent[]>(AGENTS, [], (list) =>
    list.filter((a) => a.id !== id),
  );
}

export async function setPassword(id: string, password: unknown) {
  const next = hashPassword(checkPassword(password));
  let updated: Agent | undefined;
  await updateJson<Agent[]>(AGENTS, [], (list) =>
    list.map((a) => {
      if (a.id !== id) return a;
      updated = { ...a, ...next };
      return updated;
    }),
  );
  if (!updated) throw new InputError("That agent no longer exists.");
  return updated;
}

export async function changeOwnPassword(
  agent: Agent,
  current: unknown,
  next: unknown,
) {
  if (!passwordMatches(agent, String(current ?? "")))
    throw new InputError("Your current password isn't right.");
  return setPassword(agent.id, next);
}

/**
 * First-run setup: while there are no agents, a one-time code is written to
 * .data/portal/setup-code (and the server log). Only someone with access to the
 * server can read it, so a stranger can't claim the owner account.
 */
export async function setupPending(): Promise<boolean> {
  if ((await listAgents()).length) return false;
  try {
    await fs.readFile(SETUP, "utf8");
  } catch (err) {
    if (!isMissing(err)) throw err;
    const code = randomBytes(6).toString("hex");
    await fs.mkdir(path.dirname(SETUP), { recursive: true });
    await fs.writeFile(SETUP, code, { mode: 0o600 });
    console.log(
      `[portal] No agent accounts yet. Setup code: ${code} (also in .data/portal/setup-code)`,
    );
  }
  return true;
}

export async function createOwner(input: {
  code?: unknown;
  name?: unknown;
  email?: unknown;
  password?: unknown;
}) {
  let created!: Agent;
  await updateJson<Agent[]>(AGENTS, [], async (list) => {
    if (list.length)
      throw new InputError("The portal is already set up. Sign in instead.");
    const code = await fs.readFile(SETUP, "utf8").catch(() => "");
    if (!code || !same(String(input.code ?? "").trim(), code.trim()))
      throw new InputError("That setup code isn't right.");
    created = newAgent(input, "owner", list);
    return [created];
  });
  await fs.rm(SETUP, { force: true });
  return created;
}
