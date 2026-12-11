import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-[13px] text-red-600",
    "field": "flex flex-col gap-2",
    "form": "flex flex-col gap-4",
    "input": "h-12 w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-6 text-[17px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "label": "text-[13px] font-medium text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-body)]",
    "link": "text-[13px] text-[var(--brand-accent)] underline underline-offset-4 transition-colors duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "notice": "mt-4 rounded-[15px] bg-[var(--brand-hover)] px-6 py-3 text-[13px] text-[var(--brand-fg-muted)]",
    "root": "w-full max-w-md mx-auto bg-[var(--brand-surface)] rounded-[50px] border border-[var(--brand-border)] p-12 shadow-[rgba(6,10,60,0.55)_0px_24px_48px_-20px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "sso": "mt-6 flex flex-col gap-3 border-t border-[var(--brand-border)] pt-6",
    "ssoButton": "h-12 w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 text-[17px] text-[var(--brand-fg)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "submit": "h-12 w-full rounded-[50px] bg-[var(--brand-primary)] px-6 text-[17px] text-[var(--brand-bg)] font-[family-name:var(--brand-font-heading)] shadow-[rgba(6,10,60,0.3)_0px_1px_3px_0px] transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "title": "text-[50px] leading-tight font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)] mb-6"
  },
  "DataForm": {
    "actions": "flex items-center justify-end gap-3 pt-6 border-t border-[var(--brand-border)]",
    "checkbox": "h-6 w-6 rounded-[9px] border border-[var(--brand-border)] bg-[var(--brand-bg)] accent-[var(--brand-accent)] transition-colors duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "error": "text-[13px] text-red-600",
    "field": "flex flex-col gap-2",
    "input": "h-12 w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-6 text-[17px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "label": "text-[13px] font-medium text-[var(--brand-fg-muted)]",
    "notice": "rounded-[15px] bg-[var(--brand-hover)] px-6 py-3 text-[13px] text-[var(--brand-fg-muted)]",
    "root": "w-full bg-[var(--brand-surface)] rounded-[50px] border border-[var(--brand-border)] p-12 shadow-[rgba(6,10,60,0.3)_0px_1px_3px_0px] font-[family-name:var(--brand-font-body)] text-[17px] text-[var(--brand-fg)] flex flex-col gap-6",
    "select": "h-12 w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-6 text-[17px] text-[var(--brand-fg)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "submit": "h-12 rounded-[50px] bg-[var(--brand-primary)] px-6 text-[17px] text-[var(--brand-bg)] font-[family-name:var(--brand-font-heading)] shadow-[rgba(6,10,60,0.3)_0px_1px_3px_0px] transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "textarea": "min-h-32 w-full rounded-[15px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-6 py-3 text-[17px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none"
  },
  "DataList": {
    "action": "h-12 rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 text-[13px] text-[var(--brand-fg)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "badge": "inline-flex items-center rounded-[50px] bg-[var(--brand-accent)] px-3 py-1 text-[13px] text-[var(--brand-bg)]",
    "empty": "col-span-full py-12 text-center text-[17px] text-[var(--brand-fg-muted)]",
    "error": "col-span-full py-6 text-center text-[17px] text-red-600",
    "image": "h-16 w-16 rounded-[50px] object-cover border border-[var(--brand-border)]",
    "item": "flex flex-col gap-2 rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] p-6 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "itemMeta": "text-[13px] text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-[13px] text-[var(--brand-fg-muted)]",
    "itemTitle": "text-[17px] font-semibold text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    "list": "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4",
    "root": "w-full bg-[var(--brand-surface)] rounded-[50px] border border-[var(--brand-border)] p-6 shadow-[rgba(6,10,60,0.3)_0px_1px_3px_0px] font-[family-name:var(--brand-font-body)] text-[17px] text-[var(--brand-fg)]",
    "search": "h-12 w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-6 text-[17px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] mb-6 transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "skeleton": "h-32 w-full rounded-[50px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none"
  },
  "DataTable": {
    "cell": "px-4 py-3 text-[17px] text-[var(--brand-fg)] align-middle",
    "empty": "px-4 py-12 text-center text-[17px] text-[var(--brand-fg-muted)]",
    "error": "px-4 py-6 text-center text-[17px] text-red-600",
    "filter": "h-12 rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 text-[13px] text-[var(--brand-fg)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "head": "border-b border-[var(--brand-border)]",
    "headCell": "px-4 py-3 text-[13px] font-semibold uppercase tracking-wide text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-heading)]",
    "pageButton": "h-12 min-w-12 rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-6 text-[13px] text-[var(--brand-fg)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "pagination": "mt-6 flex items-center justify-end gap-2",
    "root": "w-full bg-[var(--brand-surface)] rounded-[50px] border border-[var(--brand-border)] p-6 shadow-[rgba(6,10,60,0.3)_0px_1px_3px_0px] font-[family-name:var(--brand-font-body)] text-[17px] text-[var(--brand-fg)]",
    "row": "border-b border-[var(--brand-border)] transition-colors duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "search": "h-12 flex-1 min-w-[200px] rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-6 text-[17px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "skeleton": "h-6 w-full rounded-[50px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    "table": "w-full border-collapse text-left text-[17px]",
    "toolbar": "flex flex-wrap items-center gap-3 mb-6 px-2"
  }
};
