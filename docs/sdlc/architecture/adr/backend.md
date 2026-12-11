<!-- sdlc:auto:start adr -->
# ADR-0002: Use Spring Boot 4.1 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Spring Boot 4.1

## Decision Outcome

Chosen option: Spring Boot 4.1, because Named by the approved stack. In this design it serves only an operational health endpoint and holds no note logic or data, because all note storage is local to the browser by the product owner's decision.

## Consequences

Running a backend that notes never touch adds minor hosting overhead; kept to a single small instance to stay cheap, matching the 'free, tiny hosting' intent.
<!-- sdlc:auto:end adr -->