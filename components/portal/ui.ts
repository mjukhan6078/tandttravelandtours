/** Shared control styles for the agent portal: larger targets than the site's compact shadcn buttons. */
const base =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
export const btn = {
  primary: `${base} bg-primary text-white hover:bg-cta-hover`,
  outline: `${base} border border-input bg-white text-navy hover:bg-secondary`,
  ghost: `${base} text-navy hover:bg-secondary`,
  danger: `${base} border border-destructive/30 bg-white text-destructive hover:bg-destructive/10`,
};
export const input =
  "block w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/40";
export const label = "mb-1.5 block text-sm font-medium text-navy";
export const help = "mt-1.5 text-xs text-muted-foreground";
export const card = "rounded-2xl border border-border bg-white";

/** POSTs JSON to the portal API. Returns the reply, or `{ error }` in words an agent can act on. */
export async function portalPost<T = Record<string, unknown>>(
  action: string,
  body: unknown,
): Promise<T & { error?: string }> {
  try {
    const form = body instanceof FormData;
    const res = await fetch(`/api/portal/${action}`, {
      method: "POST",
      headers: form ? undefined : { "Content-Type": "application/json" },
      body: form ? body : JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && action !== "login")
      window.location.assign("/portal/login");
    if (!res.ok)
      return { ...data, error: data.error || "That didn't work. Try again." };
    return data;
  } catch {
    return {
      error: "Couldn't reach the server. Check your connection and try again.",
    } as T & { error: string };
  }
}
