# Development Progress

**Last updated:** 2026-12-21

## Current phase
Phase 6 — Frontend development (in progress)

## Current working feature
League detail page

## Completed tasks
- Phase 1: planning, architecture, provider evaluation
- Phase 2: environment, backend and frontend skeletons
- Phase 3: database, Flyway V1 schema (14 tables)
- Phase 4 read-only APIs with demo data: Leagues (V2), Teams (V3), Players (V4), Matches (V5), Standings (computed, TD-010 accepted; verified), Swagger UI (verified), News with pagination (V6; verified by developer)

- Phase 5 so far: Spring Security baseline (default deny), registration with BCrypt, initial admin from env vars, login with JWT, GET /api/auth/me, admin-only CRUD for Leagues, Teams, Players, Matches and News (drafts, publishing, admin news list) with MANUAL source (V7) and Swagger Authorize button (commits pushed to GitHub)

- Phase 5 complete: security-check.ps1 passed (reported by developer)
- Phase 6 so far: frontend foundation (design system, layout, sidebar, routing, API client, useFetch), Leagues page (verified by screenshot); dashboard with match cards, league tables and news (code provided, visual check pending)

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
- Entities/APIs: users and roles, comments, favorites (need login, so built with Phase 5)
- CRUD (create/update/delete) — needs Phase 5 security for protection
- Request validation (Bean Validation), mapper package, pagination, Swagger/OpenAPI
- Later phases 5-10

## Exact next step
Confirm the dashboard visually; build the league detail page; then team pages, player pages, Match Center, standings, news pages; then login UI, favorites, comments, profile and the admin dashboard. Comments, favorites and profile are built alongside their frontend pages (Option B).
