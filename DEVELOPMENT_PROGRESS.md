# Development Progress

**Last updated:** 2026-12-21

## Current phase
Phase 4 — Backend development (starting)

## Current working feature
Leagues: first vertical slice (entity, repository, service, controller, demo data)

## Completed tasks
- Phase 1: planning, architecture, provider evaluation
- Phase 2: environment (Java 17 via JAVA_HOME, Maven 3.9, Node 22, MySQL 8.0.44, Git); Spring Boot 4.2.1 backend and Vite React frontend created
- Phase 3: old football_hub database dropped and recreated; app user `football_hub_app`; dependencies (JPA, Flyway, MySQL driver); datasource via DB_USERNAME / DB_PASSWORD env vars; Flyway applied V1 (14 tables + roles seeded); backend started successfully (reported by developer)

## Files created or modified
- PROJECT_PLAN.md, TECHNICAL_DECISIONS.md, DEVELOPMENT_PROGRESS.md, .gitignore
- backend/pom.xml, backend/src/main/resources/application.properties
- backend/src/main/resources/db/migration/V1__create_schema.sql

## Tests performed
- Backend starts and connects to MySQL; Flyway migration V1 applied (reported by developer)
- Not yet done: automated tests; API endpoint tests

## Known errors
None. Lessons: `setx` only affects NEW terminals (use `set` for the current one); `EXIT;` is not valid in Workbench.

## Remaining tasks
- Leagues slice, then teams, players, matches, standings, news, comments, favorites
- Phase 5 security (JWT), Phase 6+ frontend, football API sync, testing, deployment

## Exact next step
Create the League entity, repository, service, controller and V2 demo data; test GET /api/leagues.
