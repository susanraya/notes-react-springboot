<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16

## Decision Outcome

Chosen option: PostgreSQL 16, because Named by the approved stack and provisioned by default, but it stays empty: the product explicitly uses no server database and keeps notes in the browser's local storage, so no note ever reaches it.

## Consequences

An empty database is pure provisioning cost; sized at the smallest instance since it carries no application data.
<!-- sdlc:auto:end adr -->