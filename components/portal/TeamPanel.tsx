"use client";

import { useState } from "react";
import type { PublicAgent } from "@/lib/portal/auth";
import { btn, card, help, input, label, portalPost } from "./ui";

type Reply = { agents?: PublicAgent[] };

function Message({ error, done }: { error: string; done: string }) {
  if (error)
    return (
      <p role="alert" className="text-sm text-destructive">
        {error}
      </p>
    );
  if (done)
    return (
      <p role="status" className="text-sm text-navy">
        {done}
      </p>
    );
  return null;
}

function PasswordForm({ min }: { min: number }) {
  const [state, setState] = useState({ busy: false, error: "", done: "" });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true, error: "", done: "" });
    const { error } = await portalPost(
      "password",
      Object.fromEntries(new FormData(form)),
    );
    setState({
      busy: false,
      error: error ?? "",
      done: error ? "" : "Password changed. Other devices are signed out.",
    });
    if (!error) form.reset();
  }
  return (
    <form onSubmit={submit} className={`${card} space-y-4 p-4 sm:p-6`}>
      <h2 className="text-lg font-semibold text-navy">Your password</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="current" className={label}>
            Current password
          </label>
          <input
            id="current"
            name="current"
            type="password"
            required
            autoComplete="current-password"
            className={input}
          />
        </div>
        <div>
          <label htmlFor="next" className={label}>
            New password
          </label>
          <input
            id="next"
            name="next"
            type="password"
            required
            minLength={min}
            autoComplete="new-password"
            className={input}
          />
          <p className={help}>At least {min} characters.</p>
        </div>
      </div>
      <Message error={state.error} done={state.done} />
      <button type="submit" disabled={state.busy} className={btn.primary}>
        {state.busy ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export default function TeamPanel({
  me,
  initial,
  min,
}: {
  me: PublicAgent;
  initial: PublicAgent[];
  min: number;
}) {
  const [agents, setAgents] = useState(initial);
  const [state, setState] = useState({ busy: false, error: "", done: "" });
  // The agent being removed or given a new password, if any.
  const [pending, setPending] = useState<{
    id: string;
    what: "remove" | "reset";
  } | null>(null);
  const owner = me.role === "owner";

  async function send(body: Record<string, unknown>, done: string) {
    setState({ busy: true, error: "", done: "" });
    const res = await portalPost<Reply>("agents", body);
    setState({
      busy: false,
      error: res.error ?? "",
      done: res.error ? "" : done,
    });
    if (res.agents) {
      setAgents(res.agents);
      setPending(null);
    }
    return !res.error;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-navy">
          Team and password
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {owner
            ? "Give each agent their own sign-in. Remove it when they leave the office."
            : "Only the owner can add or remove agents."}
        </p>
      </div>

      <PasswordForm min={min} />

      <section className={`${card} overflow-hidden`}>
        <h2 className="px-4 pt-4 text-lg font-semibold text-navy sm:px-6 sm:pt-6">
          Agents
        </h2>
        <ul className="mt-3 divide-y divide-border border-t border-border">
          {agents.map((a) => (
            <li key={a.id} className="px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy">
                    {a.name}
                    {a.id === me.id && (
                      <span className="font-normal text-muted-foreground">
                        {" "}
                        (you)
                      </span>
                    )}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {a.email}, {a.role === "owner" ? "owner" : "agent"}
                  </p>
                </div>
                {owner && a.id !== me.id && !pending && (
                  <>
                    <button
                      onClick={() => setPending({ id: a.id, what: "reset" })}
                      className={`${btn.outline} h-9`}
                    >
                      Reset password
                    </button>
                    <button
                      onClick={() => setPending({ id: a.id, what: "remove" })}
                      className={`${btn.danger} h-9`}
                    >
                      Remove
                    </button>
                  </>
                )}
              </div>
              {pending?.id === a.id && pending.what === "remove" && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Remove {a.name}? They are signed out at once.
                  </span>
                  <button
                    disabled={state.busy}
                    onClick={() =>
                      send({ op: "remove", id: a.id }, `Removed ${a.name}.`)
                    }
                    className={`${btn.danger} h-9`}
                  >
                    Yes, remove
                  </button>
                  <button
                    onClick={() => setPending(null)}
                    className={`${btn.ghost} h-9`}
                  >
                    Keep
                  </button>
                </div>
              )}
              {pending?.id === a.id && pending.what === "reset" && (
                <form
                  className="mt-3 flex flex-wrap items-end gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(
                      {
                        op: "reset",
                        id: a.id,
                        password: new FormData(e.currentTarget).get("password"),
                      },
                      `New password set for ${a.name}. Tell them in person.`,
                    );
                  }}
                >
                  <div>
                    <label htmlFor={`reset-${a.id}`} className={label}>
                      New password for {a.name}
                    </label>
                    <input
                      id={`reset-${a.id}`}
                      name="password"
                      type="text"
                      required
                      minLength={min}
                      autoComplete="off"
                      className={input}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.busy}
                    className={btn.primary}
                  >
                    Set password
                  </button>
                  <button
                    type="button"
                    onClick={() => setPending(null)}
                    className={btn.ghost}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>
        <div className="px-4 py-3 empty:hidden sm:px-6">
          <Message error={state.error} done={state.done} />
        </div>
      </section>

      {owner && (
        <form
          className={`${card} space-y-4 p-4 sm:p-6`}
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = Object.fromEntries(new FormData(form));
            if (
              await send(
                { op: "add", ...data },
                `Added ${data.name}. Give them their email and password in person.`,
              )
            )
              form.reset();
          }}
        >
          <h2 className="text-lg font-semibold text-navy">Add an agent</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="agent-name" className={label}>
                Full name
              </label>
              <input id="agent-name" name="name" required className={input} />
            </div>
            <div>
              <label htmlFor="agent-email" className={label}>
                Email
              </label>
              <input
                id="agent-email"
                name="email"
                type="email"
                required
                autoComplete="off"
                className={input}
              />
            </div>
            <div>
              <label htmlFor="agent-password" className={label}>
                First password
              </label>
              <input
                id="agent-password"
                name="password"
                type="text"
                required
                minLength={min}
                autoComplete="off"
                className={input}
              />
              <p className={help}>
                At least {min} characters. They can change it after signing in.
              </p>
            </div>
            <div>
              <label htmlFor="agent-role" className={label}>
                Role
              </label>
              <select id="agent-role" name="role" className={input}>
                <option value="agent">
                  Agent: edits services, reads queries
                </option>
                <option value="owner">Owner: also manages agents</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={state.busy} className={btn.primary}>
            Add agent
          </button>
        </form>
      )}
    </div>
  );
}
