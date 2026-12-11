<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS

## Decision Outcome

Chosen option: AWS, because Named by the approved stack. The app is almost entirely static files plus browser storage, so AWS (S3 + CloudFront) reliably and cheaply delivers the page to whatever browser opens it, satisfying NFR-003.

## Consequences

More than enough for a tiny single-user static app; the Beanstalk and RDS resources are minimal and exist only to honour the approved backend and database layers.
<!-- sdlc:auto:end adr -->