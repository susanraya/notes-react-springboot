# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:technology stack

Product owner approved a fixed stack: React 19 frontend, Spring Boot 4.1 backend, PostgreSQL 16 database, AWS cloud. Despite the backend/database being named, the app's actual behavior is entirely front-end with browser local storage.

- Frontend: React 19 — the whole product (create/view/search/edit/delete notes against local storage) lives here; React can read/write local storage directly, no server round-trip, matching 'this device only, no backup'.
- Backend: Spring Boot 4.1 — named to satisfy the required stack choice.
- Database: PostgreSQL 16 — provisioned by default but stays empty; the app uses no server-side database at all, per the 'no backup, no sync' intent.
- Cloud: AWS — only option offered; app is free, single-user, almost entirely static files plus browser storage, so AWS just needs to serve the page reliably.

### REQ-SERVICES · approved · source: requirements:technology stack

Describes what role, if any, each named service plays given the local-only design.

- Frontend (React) is the only active service: handles note creation, listing, search, editing, deletion against browser local storage.
- Backend (Spring Boot) and Database (PostgreSQL) are named to satisfy required stack choices but are not used for note data — no server round-trip, no stored rows.
- Cloud (AWS) serves the static web app files reliably to whatever browser opens it; no dynamic hosting needs.

**Related:** REQ-STACK

### REQ-SCOPE · approved · source: requirements:capabilities in scope

Defines what the app does and deliberately does not do, to keep it a minimal single-device plain-text notes tool.

In scope: create plain-text note; view all notes in a list; search across notes; edit a note; delete a note; notes ordered most-recent-first (created or edited); notes saved in this browser/device only, no backup or sync; no login/accounts; no app passcode (device security relied on); short created/edited timestamp per note; plain text only.
Out of scope: formatting, attachments, tags, folders, reminders, export, import, sync, backup, native mobile/desktop apps, payments/subscriptions, login/accounts, app-level passcode.

### REQ-FEAT-OPENING · approved · source: requirements:functional:Opening the app

Covers how the app starts up: no account, no cost, browser-only delivery.

- Use without an account: no sign-in/registration/account prompt anywhere; user can immediately create and view notes.
- Free to use: every feature works with no payment, subscription, billing, or upgrade prompt.
- Browser-based web app: runs in a standard web browser on any device; no native mobile or desktop app provided.

### REQ-FEAT-WRITING · approved · source: requirements:functional:Writing notes

Covers creating, editing, and deleting plain-text notes, with safeguards against saving empty notes.

- Create a plain-text note: user types and saves text; it appears in the note list. Will not save an empty note — keeps user in the editor instead.
- Edit a note: open existing note, change text, save; updated text shows next time it's opened. Removing all text does not save an empty note — previous content is kept.
- Delete a note: user confirms deletion; on confirm the note is permanently removed from the device; on cancel the note is unchanged.
- Plain text only: formatting-style input (line breaks, symbols) is stored/shown as plain text; no formatting, attachments, images, tags, folders, reminders, export, import, or sync offered.

### REQ-FEAT-FINDING · approved · source: requirements:functional:Finding notes

Covers listing, ordering, timestamps, and searching notes.

- See all notes in a list: all saved notes shown together on app open, giving an overview to pick from.
- Order by most recent with timestamp: most recently created/edited note first, oldest last; editing an older note moves it to top; each note shows a short created/edited timestamp.
- Search across notes: entering a search term shows only matching notes; clearing search restores full most-recent-first list.

### REQ-FEAT-STORING · approved · source: requirements:functional:Storing notes

Covers persistence of notes locally with no backup, sync, or server involvement.

- Notes persist on this device: created/edited/deleted notes are saved locally in the same browser/device and remain present after closing and reopening the app; all storage is local, no account, no data sent to a server.
- Device-only, no backup or sync: notes stay in the one browser on the one device and do not appear in another browser or device, since there is no backup or sync.

### NFR-001 · approved · source: requirements:NFR-001

Privacy quality: notes must never leave the device.

[privacy] Notes are kept only on the user's own device and browser; never shared, published, or sent off the device to a server. Only the user can see them.

**Related:** REQ-FEAT-STORING

### NFR-002 · approved · source: requirements:NFR-002

Usability quality: empty and no-results states must be calm, not errors.

[usability] When there are no saved notes, or a search matches nothing, the app shows a clear empty or no-results state and lets the user carry on, rather than showing an error.

**Related:** REQ-FEAT-FINDING

### NFR-003 · approved · source: requirements:NFR-003

Availability quality: the static page must load reliably in-browser.

[availability] The app is served as static files and must load reliably in whatever supported browser opens it, so the single user can reach their notes whenever they open the app.

**Related:** REQ-STACK

### NFR-004 · approved · source: requirements:NFR-004

Compatibility quality: must run as a standard browser web app, no native app.

[compatibility] The app runs as a browser-based web app that can be opened in a standard web browser on any device, with no native mobile or desktop app required.

**Related:** REQ-FEAT-OPENING

### NFR-005 · approved · source: requirements:NFR-005

Availability quality (accepted risk): no backup/sync/recovery; data loss on clearing browser data is accepted.

[availability] (accepted risk) Notes live only in this browser on this device with no backup and no sync; if the user clears browser data, notes are permanently lost and cannot be recovered. Accepted to match the 'this device only, no backup' intent.

**Related:** REQ-FEAT-STORING

### NFR-006 · approved · source: requirements:NFR-006

Security quality (accepted risk): no app passcode; relies entirely on device security.

[security] (accepted risk) No login, account, or app-level passcode; privacy relies solely on the security of the user's own device, so anyone who can use the unlocked device can read the notes. Accepted decision for this scope.

**Related:** REQ-FEAT-OPENING
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Create a plain-text note, View all notes in a list, Search across notes, Edit an existing note, Delete a note, Notes ordered by most recently created or edited, Notes saved in this browser/device only, no backup or sync, No login or accounts, No app passcode; privacy relies on device security, Short created/edited timestamp shown on each note, Plain text only, no formatting, attachments, tags or export

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Spring Boot | — |
| cloud | AWS | The app is free, single-user, and almost entirely static files plus browser storage, so hosting needs are tiny — it just has to deliver the page reliably to whatever browser opens it. AWS is the only option offered and is more than enough to serve a small static web app cheaply. |
| database | PostgreSQL | You asked for no server database, no backup and no sync — notes live in the browser's local storage on the one device. So the product does not use a database at all. PostgreSQL is the only option offered and is provisioned by default, but for this app it stays empty. I'm naming it only to satisfy the required choice, not because your notes touch it. |
| frontend | React | The whole product lives in the browser: create a note, see the list, search, edit, delete, all against notes kept in the device's local storage. That is entirely a front-end job, so this layer is where your app actually is. React is the platform default and handles a small interactive list-and-editor screen like this comfortably, and it can read and write browser local storage directly with no server round-trip, which is exactly your 'this device only, no backup' intent. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Creating and managing plain-text notes

The core writing experience: the single user can create new plain-text notes, change their content later, and remove notes they no longer want. Notes are plain text only — no formatting, attachments, images, tags, or folders are supported at this scope.

### US-001: Create a plain-text note

**Priority:** critical

> As a notes user, I want to create a new plain-text note and save it, so that I can capture a personal thought and keep it in the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am in the app with the note list open | I choose to create a new note, type plain text into it, and save | the note is saved and appears in my note list |
| AC-002 | I am creating a new note | I try to save it with no text entered | the app does not save an empty note and keeps me in the note editor |
| AC-003 | I am typing a note | I enter formatting-style input such as line breaks or symbols | the content is stored and shown as plain text with no rich formatting applied |

### US-002: Edit an existing note

**Priority:** high

> As a notes user, I want to open an existing note and change its text, so that I can correct or update what I previously wrote.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have an existing note in my list | I open it, change the text, and save | the note's content is updated and the new text is shown the next time I open it |
| AC-005 | I am editing an existing note | I delete all of its text and try to save | the app does not save an empty note and keeps the note's previous content or keeps me in the editor |

### US-003: Delete a note

**Priority:** high

> As a notes user, I want to delete a note I no longer need, so that I can keep my note list relevant and uncluttered.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I have an existing note in my list | I choose to delete it and confirm | the note is permanently removed from the list and is no longer stored on this device |
| AC-007 | I choose to delete a note | I am asked to confirm and I cancel | the note is not deleted and remains in my list unchanged |

## EPIC-002: Viewing and searching notes

The single user can see all their notes in a list ordered by most recently created or edited, with a short created/edited timestamp shown on each note, and can search across notes to find a specific one.

### US-004: View all notes in a list

**Priority:** critical

> As a notes user, I want to see all my saved notes in a single list, so that I can get an overview and pick the one I want to read.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I have one or more saved notes on this device | I open the app | all my saved notes are shown together in the list |
| AC-009 | I have no saved notes on this device | I open the app | the list shows an empty state rather than an error, and I can start creating a note |

### US-005: See notes ordered by most recent activity with a timestamp

**Priority:** medium

> As a notes user, I want notes ordered by most recently created or edited, each showing a short timestamp, so that my latest notes are easy to find at the top.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I have several notes created or edited at different times | I view the note list | the note most recently created or edited appears first and the oldest appears last |
| AC-011 | I edit an older note | I return to the list | that note moves to the top of the list to reflect its most recent edit |
| AC-012 | I view a note in the list | the list is displayed | each note shows a short created or edited timestamp; exact list layout is an implementation detail |

### US-006: Search across notes

**Priority:** high

> As a notes user, I want to search across the text of my notes, so that I can quickly find a specific note without scrolling the whole list.

| ID | Given | When | Then |
|---|---|---|---|
| AC-013 | I have notes containing various text | I enter a search term | the list shows only the notes whose text matches the term |
| AC-014 | I have entered a search term that matches no notes | the search runs | the app shows a no-results state rather than an error |
| AC-015 | I have an active search term | I clear the search | the full note list is shown again in its most-recent-first order |

## EPIC-003: Local on-device storage with no backup or sync

Notes are stored only in the browser's local storage on the device and browser being used. There is no server-side database, no backup, and no sync between devices. Clearing browser data loses the notes, consistent with the user's 'this device only, no backup' intent.

### US-007: Notes persist on this device between sessions

**Priority:** critical

> As a notes user, I want my notes to remain available when I reopen the app in the same browser on the same device, so that I do not lose my notes between visits without needing an account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I have created notes in this browser on this device | I close the app and reopen it later in the same browser on the same device | my previously saved notes are still present |
| AC-017 | I use the app | I create, edit, or delete notes | all storage happens locally in this browser with no account, no sign-in, and no data sent to a server database |

### US-008: Understand that notes are device-only with no backup or sync

**Priority:** medium

> As a notes user, I want to understand that my notes live only in this browser on this device and are not backed up or synced, so that I have realistic expectations and am not surprised if notes are lost.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I open the same app in a different browser or on a different device | I view the note list there | my notes from the first device do not appear, because notes do not follow me between devices (assumption: no sync, as confirmed) |
| AC-019 | I clear my browser data or browsing storage for this app | I reopen the app | my notes are gone and cannot be recovered, because there is no backup (assumption: no backup, as confirmed) |

## EPIC-004: App boundaries: no accounts, no passcode, free, plain text only

Explicitly captures the deliberate scope boundaries so they are testable: no login or accounts, no app-level passcode (privacy relies on device security), no payments (the app is free), and plain text only with no formatting, attachments, tags, reminders, export, import, or sync. Delivered as a browser-based web app, as this platform does not build native mobile or desktop apps.

### US-009: Use the app without any login or account

**Priority:** high

> As a notes user, I want to use the app immediately without signing in or creating an account, so that the app stays simple and I can start taking notes right away.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I open the web app for the first time or any time after | the app loads | I can immediately create and view notes with no sign-in, registration, or account prompt anywhere in the app |

### US-010: Rely on device security for privacy with no app passcode

**Priority:** medium

> As a notes user, I want the app to keep my notes local and unshared without requiring an app passcode, so that my notes stay private through the security of my own device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I open the app | I access my notes | the app does not prompt for any app-level passcode or PIN, and privacy relies on the security of the device itself (decision: no app passcode, as confirmed) |
| AC-022 | I use the app | I create or view notes | notes are never shared with anyone else and are not published or sent off the device |

### US-011: Use the app free of charge

**Priority:** low

> As a notes user, I want to use every feature without any payment, so that I never face a cost, subscription, or billing step.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | I use any feature of the app | I create, edit, search, or delete notes | no payment, subscription, billing, or upgrade prompt appears anywhere (assumption: the app is free, as confirmed) |

### US-012: Work within the plain-text-only scope

**Priority:** low

> As a notes user, I want the app to stay focused on plain-text notes, so that the experience stays simple and matches what was agreed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I am working with notes | I look for formatting, attachments, images, tags, folders, reminders, export, import, or sync | none of these are offered, because the app is plain text only at this scope (assumption: these exclusions are confirmed) |
| AC-025 | I open the app on any device | the app loads | it runs as a browser-based web app, since native mobile or desktop apps are not built at this scope (assumption: browser-based delivery, as confirmed) |
<!-- sdlc:auto:end epics -->
