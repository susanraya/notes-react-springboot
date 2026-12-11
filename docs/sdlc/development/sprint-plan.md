# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Core note creation, editing, deletion, list view with recency ordering, local persistence across sessions, and the no-login/no-passcode boundaries

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Create a plain-text note | 5 | frontend-agent | — |
| US-002 | Story | Edit an existing note | 3 | frontend-agent | US-001 |
| US-003 | Story | Delete a note | 3 | frontend-agent | US-001 |
| US-004 | Story | View all notes in a list | 3 | frontend-agent | US-001 |
| US-005 | Story | See notes ordered by most recent activity with a timestamp | 2 | frontend-agent | US-004 |
| US-007 | Story | Notes persist on this device between sessions | 2 | frontend-agent | US-001 |
| US-009 | Story | Use the app without any login or account | 1 | frontend-agent | — |
| US-010 | Story | Rely on device security for privacy with no app passcode | 1 | frontend-agent | — |

## Sprint 2: Sprint 2

Search across notes, device-only/no-backup messaging, and confirming the free and plain-text-only scope boundaries

Capacity: 20 points · Committed: 6

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-006 | Story | Search across notes | 3 | frontend-agent | US-004 |
| US-008 | Story | Understand that notes are device-only with no backup or sync | 1 | frontend-agent | US-007 |
| US-011 | Story | Use the app free of charge | 1 | frontend-agent | — |
| US-012 | Story | Work within the plain-text-only scope | 1 | frontend-agent | US-001 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
