"use client";

import {
  ArrowLeft,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  ImageIcon,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import {
  collectionFor,
  type Field,
  type Item,
  type Option,
} from "@/lib/portal/schema";
import { btn, card, help, input, label as labelClass, portalPost } from "./ui";

type Lookups = { routes: Option[] };

const WIDE = new Set(["group", "items", "list", "numbers", "image", "images", "checks"]);
const isWide = (f: Field) =>
  WIDE.has(f.kind) || (f.kind === "text" && !!f.long);

function Fields({
  fields,
  value,
  onChange,
  lookups,
}: {
  fields: Field[];
  value: Item;
  onChange: (v: Item) => void;
  lookups: Lookups;
}) {
  return (
    <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.key} className={isWide(f) ? "sm:col-span-2" : ""}>
          <FieldInput
            field={f}
            value={value[f.key]}
            onChange={(v) => onChange({ ...value, [f.key]: v })}
            lookups={lookups}
          />
        </div>
      ))}
    </div>
  );
}

function ImageInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  const file = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const src = typeof value === "string" ? value : "";

  async function upload(picked: File | undefined) {
    if (!picked) return;
    setBusy(true);
    setError("");
    const body = new FormData();
    body.append("file", picked);
    const res = await portalPost<{ path?: string }>("upload", body);
    setBusy(false);
    if (res.error || !res.path)
      return setError(res.error || "The upload didn't finish. Try again.");
    onChange(res.path);
  }

  return (
    <div className="flex items-start gap-4">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- a plain preview of the uploaded file
        <img
          src={src}
          alt=""
          className="h-28 w-24 shrink-0 rounded-lg border border-border object-cover"
        />
      ) : (
        <div className="grid h-28 w-24 shrink-0 place-items-center rounded-lg border border-dashed border-input text-muted-foreground">
          <ImageIcon className="size-6" aria-hidden />
        </div>
      )}
      <div>
        <input
          ref={file}
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => upload(e.target.files?.[0])}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => file.current?.click()}
            className={btn.outline}
          >
            {busy ? "Uploading…" : src ? "Replace image" : "Upload image"}
          </button>
          {src && (
            <button
              type="button"
              onClick={() => onChange(undefined)}
              className={btn.ghost}
            >
              Remove
            </button>
          )}
        </div>
        <p className={help}>JPG, PNG or WebP, up to 6 MB.</p>
        {error && (
          <p role="alert" className="mt-1.5 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function ImagesInput({ id, value, onChange }: { id: string; value: unknown; onChange: (v: unknown) => void }) {
  const file = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const paths = (Array.isArray(value) ? value : []) as string[];

  async function upload(picked: FileList | null) {
    if (!picked?.length) return;
    setBusy(true);
    setError("");
    const added: string[] = [];
    for (const one of Array.from(picked)) {
      const body = new FormData();
      body.append("file", one);
      const res = await portalPost<{ path?: string }>("upload", body);
      if (res.error || !res.path) {
        setError(res.error || "An upload didn't finish. Try again.");
        break;
      }
      added.push(res.path);
    }
    setBusy(false);
    if (added.length) onChange([...paths, ...added]);
    if (file.current) file.current.value = "";
  }

  return (
    <div>
      <ul className="flex flex-wrap gap-3">
        {paths.map((src, i) => (
          <li key={src} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element -- a plain preview of the uploaded file */}
            <img src={src} alt="" className="size-24 rounded-lg border border-border object-cover" />
            <button
              type="button"
              onClick={() => onChange(paths.filter((_, n) => n !== i))}
              aria-label={`Remove photo ${i + 1}`}
              className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full border border-border bg-white text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-3.5" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <input ref={file} id={id} type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => upload(e.target.files)} />
      <button type="button" disabled={busy} onClick={() => file.current?.click()} className={`${btn.outline} ${paths.length ? "mt-3" : ""}`}>
        <Plus className="size-4" aria-hidden />
        {busy ? "Uploading…" : "Add photos"}
      </button>
      <p className={help}>JPG, PNG or WebP, up to 6 MB each.</p>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function ItemsInput({
  field: f,
  value,
  onChange,
  lookups,
}: {
  field: Extract<Field, { kind: "items" }>;
  value: unknown;
  onChange: (v: unknown) => void;
  lookups: Lookups;
}) {
  const list = (Array.isArray(value) ? value : []) as Item[];
  const [open, setOpen] = useState<number | null>(null);
  const swap = (i: number) => {
    const next = [...list];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
    setOpen(null);
  };
  return (
    <fieldset className="rounded-xl border border-border bg-surface/70 p-4">
      <legend className="px-1 text-sm font-semibold text-navy">
        {f.label}
      </legend>
      {f.help && <p className="mb-3 text-xs text-muted-foreground">{f.help}</p>}
      <ul className="space-y-2">
        {list.map((entry, i) => {
          const title = String(entry[f.title] ?? "") || `New ${f.itemName}`;
          return (
            <li key={i} className="rounded-lg border border-border bg-white">
              <div className="flex items-center gap-1 pr-1.5">
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-navy"
                >
                  {open === i ? (
                    <ChevronDown className="size-4 shrink-0" aria-hidden />
                  ) : (
                    <ChevronRight className="size-4 shrink-0" aria-hidden />
                  )}
                  <span className="truncate">{title}</span>
                </button>
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => swap(i)}
                  aria-label={`Move ${title} up`}
                  className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-navy disabled:opacity-30"
                >
                  <ArrowUp className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChange(list.filter((_, n) => n !== i));
                    setOpen(null);
                  }}
                  aria-label={`Remove ${title}`}
                  className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
              {open === i && (
                <div className="border-t border-border p-3 sm:p-4">
                  <Fields
                    fields={f.fields}
                    value={entry}
                    onChange={(v) =>
                      onChange(list.map((e, n) => (n === i ? v : e)))
                    }
                    lookups={lookups}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => {
          onChange([...list, {}]);
          setOpen(list.length);
        }}
        className={`${btn.outline} mt-3 h-9`}
      >
        <Plus className="size-4" aria-hidden />
        Add {f.itemName}
      </button>
    </fieldset>
  );
}

function FieldInput({
  field: f,
  value,
  onChange,
  lookups,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
  lookups: Lookups;
}) {
  const id = useId();
  const optional = !f.required && (
    <span className="font-normal text-muted-foreground"> (optional)</span>
  );
  const hint = f.help && <p className={help}>{f.help}</p>;

  switch (f.kind) {
    case "text":
      return (
        <>
          <label htmlFor={id} className={labelClass}>
            {f.label}
            {optional}
          </label>
          {f.long ? (
            <textarea
              id={id}
              rows={3}
              value={String(value ?? "")}
              onChange={(e) => onChange(e.target.value)}
              className={input}
            />
          ) : (
            <input
              id={id}
              value={String(value ?? "")}
              maxLength={f.max}
              onChange={(e) => onChange(e.target.value)}
              className={input}
            />
          )}
          {hint}
        </>
      );
    case "number":
      return (
        <>
          <label htmlFor={id} className={labelClass}>
            {f.label}
            {optional}
          </label>
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={f.min ?? 0}
            value={typeof value === "number" ? value : ""}
            onChange={(e) =>
              onChange(
                e.target.value === "" ? undefined : Number(e.target.value),
              )
            }
            className={input}
          />
          {hint}
        </>
      );
    case "select": {
      const options = f.from ? lookups[f.from] : f.options;
      return (
        <>
          <label htmlFor={id} className={labelClass}>
            {f.label}
            {optional}
          </label>
          <select
            id={id}
            value={String(value ?? "")}
            onChange={(e) =>
              onChange(
                e.target.value === ""
                  ? undefined
                  : (options.find((o) => String(o.value) === e.target.value)
                      ?.value ?? e.target.value),
              )
            }
            className={input}
          >
            <option value="">{f.required ? "Choose…" : "None"}</option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {hint}
        </>
      );
    }
    case "bool":
      return (
        <label className="flex h-full items-center gap-2.5 text-sm text-navy sm:pt-6">
          <input
            type="checkbox"
            checked={value === true}
            onChange={(e) => onChange(e.target.checked || undefined)}
            className="size-4 accent-primary"
          />
          {f.label}
        </label>
      );
    case "list": {
      const lines = Array.isArray(value) ? value : [];
      return (
        <>
          <label htmlFor={id} className={labelClass}>
            {f.label}
          </label>
          <textarea
            id={id}
            rows={Math.max(3, lines.length + 1)}
            value={lines.join("\n")}
            onChange={(e) => onChange(e.target.value.split("\n"))}
            className={input}
          />
          {hint}
        </>
      );
    }
    case "checks": {
      const picked = Array.isArray(value) ? value : [];
      return (
        <fieldset>
          <legend className={labelClass}>{f.label}</legend>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {f.options.map((o) => (
              <label
                key={o.value}
                className="flex items-center gap-2 text-sm text-navy"
              >
                <input
                  type="checkbox"
                  checked={picked.includes(o.value)}
                  onChange={(e) =>
                    onChange(
                      e.target.checked
                        ? [...picked, o.value]
                        : picked.filter((v) => v !== o.value),
                    )
                  }
                  className="size-4 accent-primary"
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    case "image":
      return (
        <>
          <label htmlFor={id} className={labelClass}>
            {f.label}
            {optional}
          </label>
          <ImageInput id={id} value={value} onChange={onChange} />
          {hint}
        </>
      );
    case "images":
      return (
        <>
          <label htmlFor={id} className={labelClass}>
            {f.label}
          </label>
          <ImagesInput id={id} value={value} onChange={onChange} />
          {f.help && <p className={help}>{f.help}</p>}
        </>
      );
    case "numbers": {
      const rec = (value && typeof value === "object" ? value : {}) as Record<
        string,
        number | undefined
      >;
      return (
        <fieldset>
          <legend className={labelClass}>{f.label}</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {f.keys.map((k) => (
              <label key={k.id} className="text-xs text-muted-foreground">
                {k.label}
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={rec[k.id] ?? ""}
                  onChange={(e) =>
                    onChange({
                      ...rec,
                      [k.id]:
                        e.target.value === ""
                          ? undefined
                          : Number(e.target.value),
                    })
                  }
                  className={`${input} mt-1`}
                />
              </label>
            ))}
          </div>
          {hint}
        </fieldset>
      );
    }
    case "group":
      return (
        <fieldset className="rounded-xl border border-border bg-surface/70 p-4">
          <legend className="px-1 text-sm font-semibold text-navy">
            {f.label}
          </legend>
          {f.optional && (
            <label
              className={`flex items-center gap-2.5 text-sm text-navy ${value ? "mb-4" : ""}`}
            >
              <input
                type="checkbox"
                checked={!!value}
                onChange={(e) => onChange(e.target.checked ? {} : undefined)}
                className="size-4 accent-primary"
              />
              Add {f.label.toLowerCase()}
            </label>
          )}
          {f.help && <p className={`${help} ${value ? "-mt-2 mb-4" : ""}`}>{f.help}</p>}
          {(!f.optional || !!value) && (
            <Fields
              fields={f.fields}
              value={(value ?? {}) as Item}
              onChange={onChange}
              lookups={lookups}
            />
          )}
        </fieldset>
      );
    case "items":
      return (
        <ItemsInput
          field={f}
          value={value}
          onChange={onChange}
          lookups={lookups}
        />
      );
  }
}

export default function CollectionEditor({
  collectionKey,
  initial,
  lookups,
}: {
  collectionKey: string;
  initial: Item[];
  lookups: Lookups;
}) {
  const c = collectionFor(collectionKey)!;
  const [items, setItems] = useState(initial);
  // index null = a new record.
  const [editing, setEditing] = useState<{
    index: number | null;
    draft: Item;
  } | null>(null);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  // "Umrah packages" keeps its capital mid-sentence.
  const plural = c.label.startsWith("Umrah") ? c.label : c.label.toLowerCase();
  const titleOf = (item: Item) =>
    String(item[c.titleKey] ?? "") || `New ${c.singular}`;

  function open(index: number | null) {
    setEditing({ index, draft: index === null ? {} : items[index] });
    setError("");
    setNotice("");
    setConfirmDelete(false);
    window.scrollTo({ top: 0 });
  }

  async function save(next: Item[], done: string) {
    setBusy(true);
    setError("");
    const res = await portalPost<{ items?: Item[] }>("catalog", {
      key: c.key,
      items: next,
    });
    setBusy(false);
    if (res.error || !res.items)
      return setError(res.error || "The save didn't finish. Try again.");
    setItems(res.items);
    setEditing(null);
    setNotice(done);
    window.scrollTo({ top: 0 });
  }

  if (editing) {
    const { index, draft } = editing;
    const isNew = index === null;
    const locked =
      !isNew && (c.keep ?? []).includes(String(items[index][c.idKey]));
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save(
            isNew
              ? [...items, draft]
              : items.map((item, i) => (i === index ? draft : item)),
            `Saved ${titleOf(draft)}. The website shows it now.`,
          );
        }}
      >
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All {plural}
        </button>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-navy">
          {isNew ? `New ${c.singular}` : titleOf(draft)}
        </h1>

        <div className={`${card} mt-6 p-4 sm:p-6`}>
          <Fields
            fields={c.fields}
            value={draft}
            onChange={(v) => setEditing({ index, draft: v })}
            lookups={lookups}
          />
        </div>

        <div className="sticky bottom-0 -mx-4 mt-6 border-t border-border bg-surface/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-b-xl sm:px-0">
          {error && (
            <p
              role="alert"
              className="mb-3 rounded-lg border border-destructive/30 bg-white px-3 py-2.5 text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" disabled={busy} className={btn.primary}>
              {busy ? "Saving…" : isNew ? `Add ${c.singular}` : "Save changes"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => setEditing(null)}
              className={btn.ghost}
            >
              Cancel
            </button>
            {!isNew && !c.fixed && !locked && (
              <span className="ml-auto flex items-center gap-2">
                {confirmDelete ? (
                  <>
                    <span className="text-sm text-muted-foreground">
                      Delete it from the website?
                    </span>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        save(
                          items.filter((_, i) => i !== index),
                          `Deleted ${titleOf(items[index])}.`,
                        )
                      }
                      className={btn.danger}
                    >
                      Yes, delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className={btn.ghost}
                    >
                      Keep
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className={btn.danger}
                  >
                    <Trash2 className="size-4" aria-hidden />
                    Delete {c.singular}
                  </button>
                )}
              </span>
            )}
            {locked && (
              <span className="ml-auto text-xs text-muted-foreground">
                The website depends on this {c.singular}, so it can be edited
                but not deleted.
              </span>
            )}
          </div>
        </div>
      </form>
    );
  }

  const q = query.trim().toLowerCase();
  const rows = items
    .map((item, index) => ({ item, index }))
    .filter(
      ({ item }) =>
        !q || `${titleOf(item)} ${c.subtitle(item)}`.toLowerCase().includes(q),
    );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <h1 className="text-2xl font-bold tracking-tight text-navy">
            {c.label}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">{c.blurb}</p>
          <a
            href={c.page}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            See it on the website
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        </div>
        {!c.fixed && (
          <button onClick={() => open(null)} className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            Add {c.singular}
          </button>
        )}
      </div>

      {notice && (
        <p
          role="status"
          className="mt-5 rounded-lg border border-brand-cyan/40 bg-accent px-3 py-2.5 text-sm text-navy"
        >
          {notice}
        </p>
      )}

      {items.length > 8 && (
        <div className="relative mt-6">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${items.length} ${plural}`}
            aria-label={`Search ${plural}`}
            className={`${input} pl-9`}
          />
        </div>
      )}

      <ul className={`${card} mt-4 divide-y divide-border overflow-hidden`}>
        {rows.map(({ item, index }) => {
          const thumb = [item.flyer, item.image].find(
            (v): v is string => typeof v === "string",
          );
          return (
            <li key={String(item[c.idKey])}>
              <button
                onClick={() => open(index)}
                className="flex w-full items-center gap-4 px-4 py-3 text-left hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                {thumb && (
                  // eslint-disable-next-line @next/next/no-img-element -- small list thumbnail
                  <img
                    src={thumb}
                    alt=""
                    loading="lazy"
                    className="size-11 shrink-0 rounded-md border border-border object-cover"
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-navy">
                    {titleOf(item)}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {c.subtitle(item)}
                  </span>
                </span>
                <span className="text-sm font-medium text-primary">Edit</span>
                <ChevronRight
                  className="size-4 text-muted-foreground"
                  aria-hidden
                />
              </button>
            </li>
          );
        })}
        {!rows.length && (
          <li className="px-4 py-8 text-center text-sm text-muted-foreground">
            Nothing matches “{query}”. Clear the search to see everything.
          </li>
        )}
      </ul>
    </>
  );
}
