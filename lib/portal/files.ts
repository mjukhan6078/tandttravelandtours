import { promises as fs } from "fs";
import path from "path";

/** Everything the site saves at runtime. In Docker this is the `inquire_data` volume. */
export const dataPath = (...parts: string[]) =>
  path.join(process.cwd(), ".data", ...parts);

export const isMissing = (err: unknown) =>
  (err as NodeJS.ErrnoException).code === "ENOENT";

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch (err) {
    if (isMissing(err)) return fallback;
    throw err;
  }
}

const queues = new Map<string, Promise<unknown>>();

/** Read-change-write, one at a time per file, through a temp file so a crash never leaves half a file. */
export function updateJson<T>(
  file: string,
  fallback: T,
  change: (current: T) => T | Promise<T>,
): Promise<T> {
  const run = (queues.get(file) ?? Promise.resolve()).then(async () => {
    const next = await change(await readJson(file, fallback));
    await fs.mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await fs.writeFile(tmp, `${JSON.stringify(next, null, 2)}\n`, {
      mode: 0o600,
    });
    await fs.rename(tmp, file);
    return next;
  });
  queues.set(
    file,
    run.catch(() => undefined),
  );
  return run;
}
