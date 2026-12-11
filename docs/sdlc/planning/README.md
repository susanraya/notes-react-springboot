# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core writing experience: create, edit, and delete plain-text notes. No formatting, attachments, images, tags, or folders are in scope.

Goal: single user can create new plain-text notes, change their content later, and remove notes no longer wanted, staying strictly plain-text at this scope.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Single user can view all notes in one list ordered by most recent activity, with a short timestamp per note, and can search across note text.

Goal: provide an overview list (most-recently created/edited first, each showing a short timestamp) plus a search capability to find a specific note without scrolling.

**Related:** US-004, US-005, US-006

### EPIC-003 · approved · source: planning:EPIC-003

Notes are stored only in browser local storage on the device/browser in use -- no server database, no backup, no cross-device sync.

Goal: persist notes locally between sessions on the same device/browser with no account, while making clear to the user that clearing browser data loses notes and notes do not follow them to another device or browser, consistent with the stated 'this device only, no backup' intent.

**Related:** US-007, US-008

### EPIC-004 · approved · source: planning:EPIC-004

Deliberate scope boundaries made testable: no accounts/login, no app passcode, free of charge, plain-text only, delivered as a browser-based web app.

Goal: capture the agreed exclusions explicitly -- no login/accounts, no app-level passcode (privacy relies on device security), no payments, and plain text only with no formatting, attachments, tags, reminders, export, import, or sync. Delivered as a browser-based web app since native mobile/desktop apps are out of scope for this platform.

**Related:** US-009, US-010, US-011, US-012

### SPRINT-1 · approved · source: plan:Sprint 1

Sprint 1 goal: core note creation, editing, deletion, list view with recency ordering, local persistence across sessions, and the no-login/no-passcode boundaries.

Capacity: 20 points, fully allocated. Items (points, role): US-001 Create a plain-text note (5, frontend-agent); US-002 Edit an existing note (3, frontend-agent); US-003 Delete a note (3, frontend-agent); US-004 View all notes in a list (3, frontend-agent); US-005 See notes ordered by most recent activity with a timestamp (2, frontend-agent); US-007 Notes persist on this device between sessions (2, frontend-agent); US-009 Use the app without any login or account (1, frontend-agent); US-010 Rely on device security for privacy with no app passcode (1, frontend-agent). Total = 20 points, matching stated capacity. Mapping of stories to this sprint is inferred from the sprint goal text, since the plan's item list does not label a per-item sprint field.

**Related:** US-001, US-002, US-003, US-004, US-005, US-007, US-009, US-010

### SPRINT-2 · approved · source: plan:Sprint 2

Sprint 2 goal: search across notes, device-only/no-backup messaging, and confirming the free and plain-text-only scope boundaries.

Capacity: 20 points; items allocated total 6 points, leaving unused capacity. Items (points, role): US-006 Search across notes (3, frontend-agent); US-008 Understand that notes are device-only with no backup or sync (1, frontend-agent); US-011 Use the app free of charge (1, frontend-agent); US-012 Work within the plain-text-only scope (1, frontend-agent). Mapping of stories to this sprint is inferred from the sprint goal text, since the plan's item list does not label a per-item sprint field.

**Related:** US-006, US-008, US-011, US-012
<!-- sdlc:auto:end narrative -->
