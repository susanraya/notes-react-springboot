// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Search, X, Trash, AlertCircle, CheckCircle } = Icons;

// Notes list — Switchboard Folio. Hero band, note grid, scope footer. Local sample data only.
const NOTES = [
  { id: "n-8", ts: 260, title: "Rent transfer before the 15th", body: "Move 1,340 to the landlord's account before Monday the 15th. Last month it posted two days late and he called the apartment at 7am.", stamp: "Today, 9:42", kind: "Edited" },
  { id: "n-7", ts: 250, title: "Radiator in the back bedroom", body: "Message for Teo: the radiator knocks from about 11pm and the valve is stuck half open. Ask whether the riser was bled after the boiler work in October.", stamp: "Today, 8:05", kind: "Edited" },
  { id: "n-6", ts: 240, title: "Things Mira said at dinner", body: "\"The moon is just the sun being shy.\" Also wants a bunk bed, a dog, and to be a paleontologist on Tuesdays.", stamp: "Yesterday, 21:17", kind: "Created" },
  { id: "n-5", ts: 230, title: "Sourdough timing that actually worked", body: "Feed the starter at 7, mix at 12, three folds an hour apart, cold proof overnight. 480g flour, 350g water, 10g salt.", stamp: "Wed, 19:30", kind: "Edited" },
  { id: "n-4", ts: 220, title: "Bike: rear derailleur skipping", body: "Skips on gears 5 and 6 under load. The cable looks frayed at the shifter. Ask the shop on Rivington about a tune-up price before the weekend.", stamp: "Tue, 13:08", kind: "Created" },
  { id: "n-3", ts: 210, title: "Dr. Okonjo moved the appointment", body: "Now the 23rd at 8:15. Bring the old x-rays and the insurance card. Parking behind the building is free for the first hour.", stamp: "Mon, 10:26", kind: "Created" },
  { id: "n-2", ts: 200, title: "Books to look for at the Strand", body: "The Dispossessed, Le Guin. A Field Guide to Getting Lost, Solnit. Anything by Lucia Berlin. Do not buy another cookbook.", stamp: "5 Dec", kind: "Edited" },
  { id: "n-1", ts: 190, title: "Packing for Vermont", body: "Wool socks, the grey thermos, the snow brush from the hall closet, Mira's inhaler, the charger that is always missing.", stamp: "2 Dec", kind: "Created" },
];

const VIEWS = [
  { key: "ready", label: "notes saved" },
  { key: "loading", label: "reading storage" },
  { key: "first", label: "nothing written yet" },
  { key: "blocked", label: "storage blocked" },
  { key: "error", label: "storage unreadable" },
];

export default function Screen() {
  const navigate = useNavigate();
  const [notes, setNotes] = React.useState(NOTES);
  const [query, setQuery] = React.useState("");
  const [view, setView] = React.useState("ready");
  const [pending, setPending] = React.useState(null);
  const [flash, setFlash] = React.useState(null);

  const line = brand.neutralColor + "2e";
  const sorted = [...notes].sort((a, b) => b.ts - a.ts);
  const q = query.trim().toLowerCase();
  const results = q ? sorted.filter((n) => (n.title + " " + n.body).toLowerCase().includes(q)) : sorted;
  const empty = view === "first" || notes.length === 0;

  const items = results.map((n) => ({
    id: n.id,
    title: n.title,
    subtitle: n.body.length > 118 ? n.body.slice(0, 118).trimEnd() + "…" : n.body,
    meta: n.stamp,
    badge: n.kind,
  }));

  function confirmDelete() {
    const gone = pending;
    setNotes((all) => all.filter((n) => n.id !== gone.id));
    setPending(null);
    setFlash("Deleted “" + gone.title + "”. It is gone from this browser.");
  }

  return (
    <div className="min-h-full" style={{ backgroundColor: brand.backgroundColor, fontFamily: brand.fontBody, color: brand.primaryColor, fontSize: "17px" }}>
      <style>{`
        .fl-focus:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: 3px; border-radius: 50px; }
        @keyframes fl-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        .fl-rise { animation: fl-rise 500ms cubic-bezier(0.22,1,0.36,1) both; }
        .fl-soft { transition: background-color 340ms cubic-bezier(0.22,1,0.36,1), color 340ms cubic-bezier(0.22,1,0.36,1), transform 340ms cubic-bezier(0.22,1,0.36,1); }
        @media (prefers-reduced-motion: reduce) { .fl-rise, .fl-soft { animation: none !important; transition: none !important; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1120px] px-[16px] pb-[49px] pt-[24px] sm:px-[24px]">

        {/* Hero band */}
        <header
          className="fl-rise grid gap-[24px] rounded-[50px] px-[24px] py-[49px] sm:px-[49px] lg:grid-cols-[1.1fr_1fr] lg:items-end"
          style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, boxShadow: "rgba(6, 10, 60, 0.55) 0px 24px 48px -20px" }}
        >
          <div>
            <h1 className="font-semibold leading-none" style={{ fontFamily: brand.fontHeading, fontSize: "50px" }}>Notes</h1>
            <p className="mt-[16px] max-w-[46ch] opacity-90" style={{ fontSize: "17px", lineHeight: 1.5 }}>
              Everything you have written, newest first. Plain text, kept in this browser on this device.
            </p>
            <dl className="mt-[24px] flex flex-wrap items-center gap-x-[24px] gap-y-[8px]" style={{ fontSize: "13px", fontVariantNumeric: "tabular-nums" }}>
              <div className="flex items-baseline gap-[6px]">
                <dt className="opacity-70">Saved here</dt>
                <dd className="font-semibold">{notes.length} {notes.length === 1 ? "note" : "notes"}</dd>
              </div>
              <div className="flex items-baseline gap-[6px] border-l pl-[16px]" style={{ borderColor: brand.backgroundColor + "40" }}>
                <dt className="opacity-70">Last edit</dt>
                <dd className="font-semibold">{sorted[0] ? sorted[0].stamp : "none yet"}</dd>
              </div>
              <div className="flex items-center gap-[6px] border-l pl-[16px]" style={{ borderColor: brand.backgroundColor + "40" }}>
                <CheckCircle size={14} aria-hidden="true" />
                <dt className="sr-only">Sync</dt>
                <dd className="opacity-90">Nothing leaves this device</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-[12px]">
            <div>
              <Label htmlFor="note-search" className="mb-[8px] block opacity-80" style={{ fontSize: "13px", color: brand.backgroundColor }}>Search your notes</Label>
              <div className="relative">
                <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-[16px] top-1/2 -translate-y-1/2" style={{ color: brand.neutralColor }} />
                <Input
                  id="note-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="radiator, Vermont, rent"
                  className="fl-focus h-[52px] w-full rounded-[50px] border-0 pl-[44px] pr-[49px]"
                  style={{ backgroundColor: brand.backgroundColor, color: brand.primaryColor, fontSize: "17px" }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="fl-focus fl-soft absolute right-[8px] top-1/2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-[50px] hover:opacity-70"
                    style={{ color: brand.neutralColor }}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
            <Button
              onClick={() => navigate("note")}
              className="fl-focus fl-soft h-[52px] w-full justify-center rounded-[50px] border-0 font-semibold hover:brightness-110 active:translate-y-[1px]"
              style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor, fontSize: "17px", boxShadow: "rgba(255, 255, 255, 0.4) 0px 1px 0px 0px inset" }}
            >
              <Plus size={17} aria-hidden="true" /> New note
            </Button>
          </div>
        </header>

        {/* Notes */}
        <section className="mt-[49px]" aria-labelledby="all-notes">
          <div className="flex flex-wrap items-baseline justify-between gap-[12px] pb-[16px]">
            <h2 id="all-notes" className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>
              {q ? "Matching notes" : "All notes"}
            </h2>
            <p style={{ fontSize: "13px", color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }} aria-live="polite">
              {view === "loading" ? "Reading this browser's storage" : q ? results.length + " of " + notes.length + " shown" : "Newest edit first"}
            </p>
          </div>

          {flash && (
            <div role="status" className="fl-rise mb-[16px] flex items-center justify-between gap-[12px] rounded-[15px] border px-[16px] py-[12px]" style={{ borderColor: line, backgroundColor: brand.backgroundColor, fontSize: "13px" }}>
              <span className="flex items-center gap-[8px]"><Trash size={14} aria-hidden="true" />{flash}</span>
              <button type="button" onClick={() => setFlash(null)} aria-label="Dismiss this message" className="fl-focus fl-soft rounded-[50px] p-[6px] hover:opacity-60"><X size={14} aria-hidden="true" /></button>
            </div>
          )}

          {view === "blocked" && (
            <div role="status" className="mb-[16px] rounded-[15px] border px-[16px] py-[12px]" style={{ borderColor: brand.accentColor, backgroundColor: brand.backgroundColor }}>
              <p className="flex items-center gap-[8px] font-semibold" style={{ fontSize: "13px" }}><AlertCircle size={14} aria-hidden="true" /> This browser is blocking storage for the app</p>
              <p className="mt-[6px] max-w-[70ch]" style={{ fontSize: "13px", color: brand.neutralColor, lineHeight: 1.5 }}>
                You can still read and write, but anything you save now disappears when the tab closes. Allow site data for this page in your browser settings, or leave private browsing, then reload.
              </p>
            </div>
          )}

          {view === "error" ? (
            <div className="rounded-[50px] border px-[24px] py-[49px] text-center sm:px-[49px]" style={{ borderColor: line, backgroundColor: brand.backgroundColor }}>
              <h3 className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>The notes in this browser could not be read</h3>
              <p className="mx-auto mt-[8px] max-w-[52ch]" style={{ fontSize: "17px", color: brand.neutralColor, lineHeight: 1.5 }}>
                The stored text came back in a shape the app does not recognise. Nothing was changed or removed. Read the storage again, and if it keeps failing, your notes may have been partly cleared by the browser.
              </p>
              <Button onClick={() => setView("ready")} className="fl-focus fl-soft mt-[24px] h-[48px] rounded-[50px] border-0 px-[24px] font-semibold hover:brightness-110" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }}>
                Read storage again
              </Button>
            </div>
          ) : empty && view !== "loading" ? (
            <Empty
              title="Nothing written here yet"
              description="This is your own notebook in this browser. Start with the thought you came here to keep, even if it is one line."
              action={<Button onClick={() => navigate("note")} className="fl-focus fl-soft h-[48px] rounded-[50px] border-0 px-[24px] font-semibold hover:brightness-110" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }}><Plus size={16} aria-hidden="true" /> Write your first note</Button>}
            />
          ) : q && results.length === 0 && view !== "loading" ? (
            <Empty
              title={"No note mentions “" + query.trim() + "”"}
              description="Search looks at every word you have written. Try a shorter word, or clear the search to see all of your notes again."
              action={<Button onClick={() => setQuery("")} className="fl-focus fl-soft h-[48px] rounded-[50px] px-[24px] font-semibold" style={{ borderColor: brand.primaryColor, color: brand.primaryColor }}>Clear the search</Button>}
            />
          ) : (
            <DataList
              items={items}
              layout="rows"
              state={view === "loading" ? "loading" : "ready"}
              emptyText="No notes in this browser."
              onItemClick={() => navigate("note")}
              actions={[{ key: "open", label: "Open" }, { key: "delete", label: "Delete" }]}
              onAction={(key, item) => {
                if (key === "delete") setPending(notes.find((n) => n.id === item.id));
                else navigate("note");
              }}
            />
          )}
        </section>

        {/* Scope footer */}
        <footer className="mt-[49px] border-t pt-[24px]" style={{ borderColor: line }}>
          <h2 className="sr-only">How this app treats your notes</h2>
          <ul className="grid gap-[24px] sm:grid-cols-3">
            <li>
              <h3 className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>Only on this device</h3>
              <p className="mt-[6px]" style={{ fontSize: "13px", color: brand.neutralColor, lineHeight: 1.5 }}>Notes live in this browser. Open the app elsewhere and it starts blank. Clear your browsing data and the notes go with it, with no backup to restore from.</p>
            </li>
            <li>
              <h3 className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>No account, no passcode</h3>
              <p className="mt-[6px]" style={{ fontSize: "13px", color: brand.neutralColor, lineHeight: 1.5 }}>Nothing to sign in to and no PIN to type. Whoever can unlock this device can read these notes, so device security is the lock.</p>
            </li>
            <li>
              <h3 className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>Free, and plain text</h3>
              <p className="mt-[6px]" style={{ fontSize: "13px", color: brand.neutralColor, lineHeight: 1.5 }}>Every part of the app is free. Text only: no formatting, attachments, tags, reminders or export, by design.</p>
            </li>
          </ul>

          <div className="mt-[24px] flex flex-wrap items-center gap-[12px] border-t pt-[16px]" style={{ borderColor: line, fontSize: "13px", color: brand.neutralColor }}>
            <span>Preview a state:</span>
            {VIEWS.map((v) => (
              <button
                key={v.key}
                type="button"
                onClick={() => { setView(v.key); setFlash(null); }}
                aria-pressed={view === v.key}
                className="fl-focus fl-soft rounded-[50px] px-[12px] py-[6px]"
                style={view === v.key
                  ? { backgroundColor: brand.primaryColor, color: brand.backgroundColor }
                  : { border: "1px solid " + line, color: brand.neutralColor }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </footer>
      </div>

      {/* Delete confirmation */}
      {pending && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-[16px] sm:items-center"
          style={{ backgroundColor: brand.primaryColor + "cc" }}
          onKeyDown={(e) => { if (e.key === "Escape") setPending(null); }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-body" className="fl-rise w-full max-w-[460px] rounded-[15px] p-[24px]" style={{ backgroundColor: brand.backgroundColor, boxShadow: "rgba(6, 10, 60, 0.55) 0px 24px 48px -20px" }}>
            <h2 id="del-title" className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>Delete “{pending.title}”?</h2>
            <p id="del-body" className="mt-[8px]" style={{ fontSize: "17px", color: brand.neutralColor, lineHeight: 1.5 }}>
              The text is removed from this browser straight away. There is no backup and no undo.
            </p>
            <div className="mt-[24px] flex flex-col-reverse gap-[12px] sm:flex-row sm:justify-end">
              <Button autoFocus onClick={() => setPending(null)} className="fl-focus fl-soft h-[48px] rounded-[50px] px-[24px] font-semibold" style={{ borderColor: brand.primaryColor, color: brand.primaryColor, backgroundColor: "transparent" }}>
                Keep the note
              </Button>
              <Button onClick={confirmDelete} className="fl-focus fl-soft h-[48px] rounded-[50px] border-0 px-[24px] font-semibold hover:brightness-110" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }}>
                <Trash size={16} aria-hidden="true" /> Delete note
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
