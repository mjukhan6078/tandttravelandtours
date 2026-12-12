"use client";

import { useState } from "react";
import { btn, card, input, portalPost } from "./ui";

/** The riyal rate behind every PKR price that is set in SAR: transport, ziaraat and the Umrah visa. */
export default function RateForm({ rate }: { rate: number }) {
  const [value, setValue] = useState(String(rate));
  const [state, setState] = useState({ busy: false, error: "", done: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ busy: true, error: "", done: "" });
    const { error } = await portalPost("rate", { sarToPkr: value });
    setState({ busy: false, error: error ?? "", done: error ? "" : `Saved. Riyal prices on the website now use PKR ${value}.` });
  }

  return (
    <form onSubmit={submit} className={`${card} mt-6 flex flex-wrap items-end gap-x-4 gap-y-3 p-4`}>
      <div className="min-w-0 flex-1 basis-64">
        <label htmlFor="sar-rate" className="font-semibold text-navy">
          Exchange rate
        </label>
        <p className="mt-0.5 text-sm text-muted-foreground">Rupees for one Saudi riyal. Transport, ziaraat and Umrah visa prices are set in riyals and shown in PKR at this rate.</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">1 SAR =</span>
        <input id="sar-rate" type="number" inputMode="decimal" min={1} max={1000} step="0.01" required value={value} onChange={(e) => setValue(e.target.value)} className={`${input} w-24`} />
        <span className="text-sm text-muted-foreground">PKR</span>
        <button type="submit" disabled={state.busy} className={btn.primary}>
          {state.busy ? "Saving…" : "Save rate"}
        </button>
      </div>
      {state.error && <p role="alert" className="basis-full text-sm text-destructive">{state.error}</p>}
      {state.done && <p role="status" className="basis-full text-sm text-navy">{state.done}</p>}
    </form>
  );
}
