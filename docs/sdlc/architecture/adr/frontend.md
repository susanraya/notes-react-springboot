<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because This is where the entire app lives: a small interactive list-and-editor screen that reads and writes the browser's local storage directly with no server round-trip, which exactly matches the 'this device only, no backup' intent. React 19 comfortably handles create/view/search/edit/delete and most-recent-first ordering client-side.

## Consequences

Being fully client-side means notes are lost if the user clears browser data (NFR-005, an accepted risk) and privacy depends on device security (NFR-006). No SSR is needed for a single-screen local app.
<!-- sdlc:auto:end adr -->