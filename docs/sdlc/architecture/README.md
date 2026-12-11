# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

Approved v1 architecture: a single-user, browser-only plain-text notes app. All create/view/search/edit/delete behavior runs client-side in React against local storage on one device; no account, passcode, payment, or server round-trip exists.

Summary per input: 'A single-user, browser-based plain-text notes app whose entire behaviour lives in the React 19 front-end... no account, no passcode, no payment and no server round-trip. The approved stack also names a Spring Boot 4.1 backend and a PostgreSQL 16 database on AWS; these are provisioned to satisfy the approved stack but hold no notes — all note data stays in the device's local storage, consistent with the user's "this device only, no backup, no sync" intent.'

### ARCH-COMP-FE · approved · source: architecture:components:fe

The Notes SPA (React 19) is the entire product: it renders the list, editor, and search box, and performs all CRUD and search logic directly in the browser against local storage.

React 19 SPA enforces plain-text-only content, non-empty save validation, delete confirmation, and most-recent-first ordering. No server call is made for any note operation.

### ARCH-COMP-BE · approved · source: architecture:components:be

Spring Boot 4.1 service exists only to satisfy the approved backend layer of the stack; it carries no note logic and stores no note data.

Serves solely an operational health endpoint (GET /health). Notes never touch this service, consistent with the all-local-storage design.

### ARCH-COMP-DB · approved · source: architecture:components:db

PostgreSQL 16 instance is provisioned by default to satisfy the approved database layer but remains empty.

No note is ever written to this database; notes live only in the browser's local storage per the 'no server database, no backup, no sync' decision.

### ARCH-CP-CREATE · approved · source: architecture:critical_paths:create_persist

Create-and-persist path: user types plain text and saves; empty notes are rejected and the editor stays open, otherwise the note is appended with a created timestamp to local storage and shown at the top of the list.

All content stored and displayed as plain text; line breaks and symbols kept verbatim, no rich formatting applied.

### ARCH-CP-SEARCH · approved · source: architecture:critical_paths:list_search_clear

List/search/clear path: on open the SPA loads notes from local storage ordered most-recently-created-or-edited first, showing a calm empty state when there are none.

Typing a search term filters the list to matching notes in-memory, or shows a no-results state; clearing the term restores the full most-recent-first list.

### ARCH-EP-HEALTH · approved · source: architecture:endpoints:GET /health

GET /health is an operational health check on the provisioned Spring Boot service, unrelated to the notes experience.

Not used by the client-side notes functionality, which performs no server calls.

### ARCH-DEPLOY-FE · approved · source: architecture:deployment_nodes:SPA static hosting

SPA static hosting via Amazon S3 + CloudFront serves the React 19 production build as static files.

Deployment node: SPA static hosting (Amazon S3 + CloudFront, Static files (React 19 build)).

### ARCH-DEPLOY-BE · approved · source: architecture:deployment_nodes:Spring Boot service

Spring Boot service runs on a single small AWS Elastic Beanstalk instance (JVM 21, Spring Boot 4.1), providing only the health endpoint.

Deployment node: Spring Boot service (AWS Elastic Beanstalk (single small instance), JVM 21, Spring Boot 4.1).

### ARCH-DEPLOY-DB · approved · source: architecture:deployment_nodes:PostgreSQL

PostgreSQL 16 runs on Amazon RDS, provisioned per the approved stack but holds no note data.

Deployment node: PostgreSQL (Amazon RDS for PostgreSQL 16, PostgreSQL 16).

### ARCH-TECH-FE · approved · source: architecture:technology_decisions:Frontend

React 19 chosen as the sole runtime for the app's list-and-editor UI, directly reading/writing browser local storage with no server round-trip.

Alternatives considered: Vue, Svelte. Rationale: React 19 comfortably handles create/view/search/edit/delete and most-recent-first ordering client-side, matching the 'this device only, no backup' intent.

### ARCH-TECH-BE · approved · source: architecture:technology_decisions:Backend

Spring Boot 4.1 named by the approved stack; in this design it serves only an operational health endpoint and holds no note logic or data.

Alternatives: none. Rationale: all note storage is local to the browser by product owner's decision.

### ARCH-TECH-DB · approved · source: architecture:technology_decisions:Database

PostgreSQL 16 named by the approved stack and provisioned by default, but stays empty since the product uses no server database.

Alternatives: none. Notes are kept in the browser's local storage, so no note ever reaches the database.

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:Cloud

AWS named by the approved stack; S3 + CloudFront reliably and cheaply deliver the static page to any browser.

Alternatives: none. Rationale given: 'The app is almost entirely static files plus browser storage, so AWS (S3 + CloudFront) reliably and cheaply delivers the page to whatever browser opens it, satisfying NFR-003.'

**Related:** NFR-003
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| fe | Notes SPA | React 19 | The whole product: renders the note list, editor and search box, and performs create/view/search/edit/delete entirely in the browser, reading and writing notes directly to the device's local storage with no server call. Enforces plain-text-only, non-empty save, delete confirmation and most-recent-first ordering. | — |
| be | Spring Boot service | Spring Boot 4.1 | Provisioned to satisfy the approved backend layer; notes never touch it. Serves only an operational health endpoint. Holds no note logic and stores no note data, matching the requirement that all storage is local to the browser. | db |
| db | PostgreSQL instance | PostgreSQL 16 | Provisioned by default to satisfy the approved database layer but stays empty: no note is ever written here, because notes live only in the browser's local storage per the 'no server database, no backup, no sync' decision. | — |

```mermaid
graph TD
  c_fe["Notes SPA"]
  c_be["Spring Boot service"]
  c_db["PostgreSQL instance"]
  c_be --> c_db
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create and persist a plain-text note locally

User types plain text and saves. The SPA rejects an empty note and keeps the editor open; otherwise it appends the note with a created timestamp to the local-storage collection and shows it at the top of the list. All content is stored and displayed as plain text (line breaks and symbols kept verbatim, no rich formatting).

- **Components:** fe
- **Modules:** NoteEditor, NoteListView, localStorageRepository
- **Key functions:** saveNote(text), validateNonEmpty(text), writeNotes(notes), sortByMostRecent(notes)

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant R as localStorageRepository
  participant L as NoteListView
  U->>E: Type plain text and save
  E->>E: validateNonEmpty(text)
  alt text is empty
    E-->>U: Keep editor open - do not save
  else text present
    E->>R: writeNotes(updated with new note and timestamp)
    R-->>E: Saved to browser local storage
    E->>L: Refresh list
    L->>L: sortByMostRecent(notes)
    L-->>U: New note shown at top
  end
```

### List, search and clear search

On open the SPA loads notes from local storage, orders them most-recently-created-or-edited first, and shows each with a short timestamp, or a calm empty state when there are none. Typing a search term filters the list to matching notes in-memory (or a no-results state); clearing the term restores the full most-recent-first list.

- **Components:** fe
- **Modules:** NoteListView, SearchBox, localStorageRepository
- **Key functions:** loadNotes(), sortByMostRecent(notes), filterByTerm(notes, term), clearSearch()

```mermaid
sequenceDiagram
  participant U as User
  participant L as NoteListView
  participant R as localStorageRepository
  participant S as SearchBox
  U->>L: Open app
  L->>R: loadNotes()
  R-->>L: notes from local storage
  L->>L: sortByMostRecent(notes)
  alt no notes
    L-->>U: Empty state - start a note
  else notes present
    L-->>U: Ordered list with timestamps
  end
  U->>S: Enter search term
  S->>L: filterByTerm(notes, term)
  alt no match
    L-->>U: No-results state
  else matches
    L-->>U: Matching notes
  end
  U->>S: Clear search
  S->>L: clearSearch()
  L-->>U: Full most-recent-first list
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA static hosting | Amazon S3 + CloudFront | Static files (React 19 build) | CDN-served static content; no app scaling needed | dev |
| Spring Boot service | AWS Elastic Beanstalk (single small instance) | JVM 21, Spring Boot 4.1 | Single instance; health endpoint only | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Smallest instance; provisioned empty | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA static hosting | Spring Boot service | HTTPS |
| Spring Boot service | PostgreSQL | TCP/TLS |

```mermaid
graph LR
  n_SPA_static_hosting["SPA static hosting<br/>Amazon S3 + CloudFront"]
  n_Spring_Boot_service["Spring Boot service<br/>AWS Elastic Beanstalk (single small instance)"]
  n_PostgreSQL["PostgreSQL<br/>Amazon RDS for PostgreSQL 16"]
  n_SPA_static_hosting -->|"HTTPS"| n_Spring_Boot_service
  n_Spring_Boot_service -->|"TCP/TLS"| n_PostgreSQL
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Spring Boot 4.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
