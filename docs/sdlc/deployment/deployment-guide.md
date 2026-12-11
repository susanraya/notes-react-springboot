# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA static hosting | Amazon S3 + CloudFront | Static files (React 19 build) | CDN-served static content; no app scaling needed | dev |
| Spring Boot service | AWS Elastic Beanstalk (single small instance) | JVM 21, Spring Boot 4.1 | Single instance; health endpoint only | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Smallest instance; provisioned empty | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p7d3fca6dab30.dshared.amplifyapp.local

**Backend URL:** https://7d3fca6dab30.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_7d3fca6dab30

**Version:** e50a81cb9ad3

**Commit:** `e50a81c`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_static_hosting["SPA static hosting<br/>Amazon S3 + CloudFront"]
  n_Spring_Boot_service["Spring Boot service<br/>AWS Elastic Beanstalk (single small instance)"]
  n_PostgreSQL["PostgreSQL<br/>Amazon RDS for PostgreSQL 16"]
  n_SPA_static_hosting -->|"HTTPS"| n_Spring_Boot_service
  n_Spring_Boot_service -->|"TCP/TLS"| n_PostgreSQL
```
<!-- sdlc:auto:end topology -->
