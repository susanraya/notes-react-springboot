// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, Home, FileText, Trash, ArrowLeft, AlertCircle } = Icons;

const PRODUCT = "notes react springboot";

const INITIAL_TEXT = `Kitchen rebuild, call with Ortiz Bouw (Thu 09:30)

Agreed on the call:
- oak worktop, 3.2 m, they re-measure on 18 Dec
- boiler stays where it is, they build around it
- two weeks of work, starting 12 Jan

Still to ask:
- do they take the old units away, or do I?
- what comes off the price if we keep the tiles (~400 euro?)
- invoice in two parts: 40% up front, rest on hand-over`;

const INITIAL_NOTE = {
  id: "note-27",
  text: INITIAL_TEXT,
  createdAt: "4 Dec 2026, 18:20",
  editedAt: "11 Dec 2026, 09:42",
};

const NOTE_FIELDS = [
  {
    key: "text",
    label: "Note text",
    type: "textarea",
    required: true,
    placeholder: "Type here. Line breaks and symbols are kept exactly as you type them.",
  },
];

const SURFACE = "rgba(255,255,255,0.94)";
const ON_DARK = "rgba(255,255,255,0.95)";
const ON_DARK_MUTED = "rgba(255,255,255,0.74)";
const CARD_SHADOW =
  "rgba(6, 10, 60, 0.3) 0px 1px 3px 0px, rgba(255, 255, 255, 0.4) 0px 1px 0px 0px inset";
const OVERLAY_SHADOW = "rgba(6, 10, 60, 0.55) 0px 24px 48px -20px";

const VIEWS = [
  { key: "ready", label: "Editing a note" },
  { key: "fresh", label: "New note" },
  { key: "loading", label: "Opening" },
  { key: "error", label: "Storage error" },
];

export default function Screen() {
  const navigate = useNavigate();
  const hairline = brand.primaryColor + "1F";
  const tint = brand.neutralColor + "14";

  const [view, setView] = React.useState("ready");
  const [note, setNote] = React.useState(INITIAL_NOTE);
  const [savedFlash, setSavedFlash] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [deleted, setDeleted] = React.useState(false);
  const cancelRef = React.useRef(null);

  React.useEffect(() => {
    if (!confirming) return;
    if (cancelRef.current) cancelRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setConfirming(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirming]);

  const isNew = view === "fresh";
  const text = isNew ? "" : note.text;
  const chars = text.length;
  const lines = text ? text.split("\n").length : 0;

  const save = (values) => {
    const body = values.text || "";
    setNote((n) => ({
      id: n.id,
      text: body,
      createdAt: isNew ? "11 Dec 2026, 11:04" : n.createdAt,
      editedAt: "Just now",
    }));
    setSavedFlash(true);
    setView("ready");
  };

  const card = {
    backgroundColor: SURFACE,
    border: "1px solid " + hairline,
    borderRadius: "50px",
    boxShadow: CARD_SHADOW,
  };
  const num = { fontVariantNumeric: "tabular-nums" };

  const meta = isNew
    ? "Nothing saved yet. It joins your list the moment you save it."
    : "Created " + note.createdAt + ". Last edited " + note.editedAt + ".";

  return (
    <div
      className="folio min-h-full p-[16px] md:p-[24px]"
      style={{ backgroundColor: brand.backgroundColor, color: brand.primaryColor, fontFamily: brand.fontBody, fontSize: "17px" }}
    >
      <style>{`
        .folio *:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: 3px; border-radius: 50px; }
        .folio textarea { min-height: 340px; font-size: 17px; line-height: 1.6; border-radius: 15px; }
        .folio button { transition: transform 340ms cubic-bezier(0.22,1,0.36,1), opacity 340ms cubic-bezier(0.22,1,0.36,1); }
        .folio button:active:not(:disabled) { transform: scale(0.98); }
        .folio button:disabled { opacity: 0.45; cursor: not-allowed; }
        @keyframes folioRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .rise { animation: folioRise 350ms cubic-bezier(0.22,1,0.36,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .rise { animation: none; }
          .folio button:active:not(:disabled) { transform: none; }
        }
      `}</style>

      <header
        className="rounded-[50px] px-[24px] py-[49px] md:px-[49px]"
        style={{ backgroundColor: brand.primaryColor, boxShadow: CARD_SHADOW }}
      >
        <div className="grid gap-[24px] lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Button
              variant="ghost"
              onClick={() => navigate("notes")}
              className="mb-[16px] min-h-[44px]"
              style={{ color: ON_DARK, border: "1px solid rgba(255,255,255,0.28)", fontSize: "13px" }}
            >
              <ArrowLeft size={16} aria-hidden="true" /> All notes
            </Button>
            <h1
              className="leading-[1.04] tracking-tight"
              style={{ fontFamily: brand.fontHeading, fontSize: "50px", color: ON_DARK }}
            >
              Note editor
            </h1>
            <p className="mt-[12px] max-w-[46ch]" style={{ color: ON_DARK_MUTED, ...num }}>
              {meta}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[8px] lg:justify-end">
            <span
              className="inline-flex min-h-[44px] items-center gap-[8px] rounded-[50px] px-[16px]"
              style={{ border: "1px solid rgba(255,255,255,0.28)", color: ON_DARK_MUTED, fontSize: "13px" }}
            >
              <Check size={14} aria-hidden="true" />
              {savedFlash ? "Saved to this browser just now" : "Kept in this browser only"}
            </span>
            <Button
              variant="ghost"
              onClick={() => setConfirming(true)}
              disabled={isNew || deleted || view !== "ready"}
              className="min-h-[44px]"
              style={{ color: ON_DARK, border: "1px solid rgba(255,255,255,0.28)", fontSize: "13px" }}
            >
              <Trash size={14} aria-hidden="true" /> Delete note
            </Button>
          </div>
        </div>
      </header>

      {deleted ? (
        <div className="mt-[24px] rise" style={card}>
          <div className="p-[49px]">
            <Empty
              title="Note deleted"
              description="It is off this browser for good. There is no backup, so it cannot be brought back. Your other notes are untouched."
              action={<Button onClick={() => navigate("notes")}>Back to all notes</Button>}
            />
          </div>
        </div>
      ) : (
        <div className="mt-[24px] grid gap-[24px] lg:grid-cols-3">
          <section className="lg:col-span-2" style={card} aria-labelledby="editor-heading">
            <div className="flex gap-[16px] p-[24px] md:p-[49px]">
              <span
                aria-hidden="true"
                className="hidden w-[6px] shrink-0 rounded-[50px] md:block"
                style={{ backgroundColor: view === "error" ? brand.neutralColor : brand.accentColor }}
              />
              <div className="min-w-0 flex-1">
                <div className="mb-[16px] flex flex-wrap items-baseline justify-between gap-[8px]">
                  <h2 id="editor-heading" className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>
                    {isNew ? "New note" : "Note"}
                  </h2>
                  <p style={{ fontSize: "13px", color: brand.neutralColor, ...num }}>
                    {view === "loading" || view === "error"
                      ? "Counted after it opens"
                      : chars + " characters, " + lines + " lines saved"}
                  </p>
                </div>

                {view === "loading" ? (
                  <div aria-busy="true" aria-label="Opening your note" className="space-y-[12px]">
                    <div className="h-[13px] w-[120px] animate-pulse rounded-[50px]" style={{ backgroundColor: tint }} />
                    <div className="h-[340px] animate-pulse rounded-[15px]" style={{ backgroundColor: tint }} />
                    <div className="h-[44px] w-[180px] animate-pulse rounded-[50px]" style={{ backgroundColor: tint }} />
                  </div>
                ) : view === "error" ? (
                  <div className="rise rounded-[15px] p-[24px]" style={{ border: "1px solid " + hairline, backgroundColor: tint }}>
                    <p className="flex items-start gap-[8px] font-semibold" style={{ fontSize: "17px" }}>
                      <AlertCircle size={18} aria-hidden="true" className="mt-[2px] shrink-0" />
                      This browser would not hand the note back
                    </p>
                    <p className="mt-[12px] max-w-[60ch]" style={{ color: brand.neutralColor }}>
                      The text is stored here on this device and the read did not finish. Nothing has been
                      written over. Try opening it again, or go back to the list and pick it from there.
                    </p>
                    <div className="mt-[16px] flex flex-wrap gap-[8px]">
                      <Button onClick={() => setView("ready")} className="min-h-[44px]">
                        Open the note again
                      </Button>
                      <Button variant="ghost" onClick={() => navigate("notes")} className="min-h-[44px]">
                        Back to all notes
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    {isNew ? (
                      <p className="mb-[16px] max-w-[60ch]" style={{ color: brand.neutralColor, fontSize: "13px" }}>
                        The first line is what you will recognise in the list, so start with something you
                        would search for.
                      </p>
                    ) : null}
                    <DataForm
                      key={view + "-" + note.editedAt}
                      fields={NOTE_FIELDS}
                      defaultValues={{ text: text }}
                      submitLabel={isNew ? "Save note" : "Save changes"}
                      successMessage={
                        isNew
                          ? "Saved. This note is now at the top of your list."
                          : "Saved. This note moved back to the top of your list."
                      }
                      onSubmit={save}
                    />
                  </>
                )}
              </div>
            </div>
          </section>

          <div className="space-y-[24px]">
            <Card style={card}>
              <CardHeader className="px-[24px] pt-[24px]">
                <CardTitle style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>This note</CardTitle>
                <CardDescription style={{ fontSize: "13px", color: brand.neutralColor }}>
                  Timestamps as your list shows them
                </CardDescription>
              </CardHeader>
              <CardContent className="px-[24px] pb-[24px]">
                <dl className="mt-[8px]" style={num}>
                  {[
                    ["Created", isNew ? "Not saved yet" : note.createdAt],
                    ["Last edited", isNew ? "Not saved yet" : note.editedAt],
                    ["Characters", view === "loading" || view === "error" ? "-" : String(chars)],
                    ["Lines", view === "loading" || view === "error" ? "-" : String(lines)],
                  ].map(([k, v], i) => (
                    <div
                      key={k}
                      className="flex items-baseline justify-between gap-[16px] py-[12px]"
                      style={i === 0 ? undefined : { borderTop: "1px solid " + hairline }}
                    >
                      <dt style={{ fontSize: "13px", color: brand.neutralColor }}>{k}</dt>
                      <dd className="text-right" style={{ fontSize: "17px" }}>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-[8px]" style={{ fontSize: "13px", color: brand.neutralColor }}>
                  Notes are listed newest first, so saving this one puts it back on top.
                </p>
              </CardContent>
            </Card>

            <Card style={card}>
              <CardHeader className="px-[24px] pt-[24px]">
                <CardTitle style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>Plain text, this device</CardTitle>
              </CardHeader>
              <CardContent className="px-[24px] pb-[24px]">
                <ul className="space-y-[12px]" style={{ fontSize: "13px", color: brand.neutralColor }}>
                  <li className="flex gap-[8px]">
                    <FileText size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
                    Text only. Line breaks, dashes and symbols are kept as typed. No bold, headings,
                    attachments or tags.
                  </li>
                  <li className="flex gap-[8px]">
                    <Home size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
                    This note lives in this browser on this device. It is not backed up, not synced and
                    never leaves the device.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      <div className="mt-[24px] flex flex-wrap items-center gap-[8px] px-[8px] pb-[8px]">
        <span style={{ fontSize: "13px", color: brand.neutralColor }}>Preview state:</span>
        {VIEWS.map((v) => {
          const on = view === v.key && !deleted;
          return (
            <button
              key={v.key}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setDeleted(false);
                setSavedFlash(false);
                setView(v.key);
              }}
              className="min-h-[44px] rounded-[50px] px-[16px]"
              style={{
                fontSize: "13px",
                border: "1px solid " + (on ? brand.accentColor : hairline),
                color: on ? brand.accentColor : brand.neutralColor,
                backgroundColor: on ? brand.accentColor + "14" : "transparent",
              }}
            >
              {on ? "• " : ""}
              {v.label}
            </button>
          );
        })}
        <span style={{ fontSize: "13px", color: brand.neutralColor }}>{PRODUCT}</span>
      </div>

      {confirming ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-[16px]"
          style={{ backgroundColor: "rgba(6,10,60,0.55)" }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            className="rise w-full max-w-[460px] p-[24px] md:p-[49px]"
            style={{ backgroundColor: SURFACE, borderRadius: "50px", boxShadow: OVERLAY_SHADOW }}
          >
            <h2 id="confirm-title" className="font-semibold" style={{ fontFamily: brand.fontHeading, fontSize: "17px" }}>
              Delete this note?
            </h2>
            <p className="mt-[12px]" style={{ color: brand.neutralColor }}>
              It is removed from this browser straight away. There is no backup and no copy anywhere else,
              so this one cannot be brought back.
            </p>
            <p
              className="mt-[16px] rounded-[15px] p-[16px]"
              style={{ backgroundColor: tint, fontSize: "13px", color: brand.neutralColor }}
            >
              First line: {note.text.split("\n")[0]}
            </p>
            <div className="mt-[24px] flex flex-wrap justify-end gap-[8px]">
              <Button
                ref={cancelRef}
                variant="ghost"
                className="min-h-[44px]"
                onClick={() => setConfirming(false)}
              >
                Keep the note
              </Button>
              <Button
                className="min-h-[44px]"
                style={{ backgroundColor: brand.primaryColor, color: ON_DARK }}
                onClick={() => {
                  setConfirming(false);
                  setDeleted(true);
                  setSavedFlash(false);
                }}
              >
                <Trash size={14} aria-hidden="true" /> Delete note
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
