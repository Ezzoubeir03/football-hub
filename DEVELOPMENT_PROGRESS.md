# Development Progress

**Last updated:** 2026-12-21

## Current phase
Phase 4 — Backend development (partly complete)

## Current working feature
Swagger/OpenAPI for API testing

## Completed tasks
- Phase 1: planning, architecture, provider evaluation
- Phase 2: environment, backend and frontend skeletons
- Phase 3: database, Flyway V1 schema (14 tables)
- Phase 4 read-only APIs with demo data: Leagues (V2), Teams (V3), Players (V4), Matches (V5), Standings (computed, TD-010 accepted; committed by developer)

## Files created or modified
- Docs: README.md, PROJECT_PLAN.md, TECHNICAL_DECISIONS.md, DEVELOPMENT_PROGRESS.md, API_DOCUMENTATION.md, .gitignore
- Backend: entity/repository/dto/service/controller/exception classes for League, Team, Player, FootballMatch
- Migrations: V1 to V5; application.properties (datasource via env vars, ddl-auto=validate, UTC time zone)

## Tests performed
- Manual browser checks of endpoints; kickoffAt confirmed as UTC (reported by developer)
- No automated tests yet

## Known errors
None.

## Remaining tasks (Phase 4 per master prompt)
- Swagger/OpenAPI (in progress)
- Entities/APIs: users and roles, news, comments, favorites
- CRUD (create/update/delete) — needs Phase 5 security for protection
- Request validation (Bean Validation), mapper package, pagination, Swagger/OpenAPI
- Later phases 5-10

## Exact next step
Add springdoc dependency, open http://localhost:8080/swagger-ui/index.html and confirm endpoints work.
