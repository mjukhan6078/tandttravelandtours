"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { btn, help, input, label, portalPost } from "./ui";

const COPY = {
  login: {
    title: "Sign in to the agent portal",
    intro:
      "For T&T office staff.",
    action: "Sign in",
    working: "Signing in…",
  },
  setup: {
    title: "Set up the agent portal",
    intro:
      "No one has an account yet. Create the owner account with the one-time setup code from the server.",
    action: "Create owner account",
    working: "Creating account…",
  },
};

export default function PortalLogin({
  mode,
  minPassword,
}: {
  mode: "login" | "setup";
  minPassword: number;
}) {
  const copy = COPY[mode];
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await portalPost(
      mode,
      Object.fromEntries(new FormData(e.currentTarget)),
    );
    if (error) {
      setError(error);
      setBusy(false);
      return;
    }
    // A full load, so the portal renders with the new session.
    window.location.assign("/portal");
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm">
      <h1 className="text-2xl font-bold tracking-tight text-navy md:text-[1.75rem]">
        {copy.title}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">{copy.intro}</p>

      <div className="mt-8 space-y-5">
        {mode === "setup" && (
          <>
            <div>
              <label htmlFor="code" className={label}>
                Setup code
              </label>
              <input
                id="code"
                name="code"
                required
                autoComplete="off"
                className={`${input} font-mono tracking-wider`}
              />
              <p className={help}>
                Saved on the server in .data/portal/setup-code. It works once.
              </p>
            </div>
            <div>
              <label htmlFor="name" className={label}>
                Your full name
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className={input}
              />
            </div>
          </>
        )}
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            className={input}
          />
        </div>
        <div>
          <label htmlFor="password" className={label}>
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              required
              minLength={mode === "setup" ? minPassword : undefined}
              autoComplete={
                mode === "setup" ? "new-password" : "current-password"
              }
              className={`${input} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-lg text-muted-foreground hover:text-navy focus-visible:outline-2 focus-visible:outline-ring"
            >
              {show ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {mode === "setup" && (
            <p className={help}>At least {minPassword} characters.</p>
          )}
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className={`${btn.primary} mt-6 h-11 w-full`}
      >
        {busy ? copy.working : copy.action}
      </button>

      {mode === "login" && (
        <p className="mt-6 text-sm text-muted-foreground">
          Forgot your password? Ask the office owner to reset it for you.
        </p>
      )}
    </form>
  );
}
