# Development Progress

**Last updated:** 2026-12-21

## Current phase
Phase 4 — Backend development

## Current working feature
Matches API (fixtures and results)

## Completed tasks
- Phase 1: planning, architecture, provider evaluation
- Phase 2: environment (Java 17, Maven, Node 22, MySQL 8, Git), backend and frontend skeletons
- Phase 3: database `football_hub`, app user, Flyway V1 schema (14 tables)
- Phase 4 so far (each slice reported working by the developer):
  - Leagues API + V2 demo data
  - Teams API (+ teams by league) + V3 demo data
  - Players API (+ players by team) + V4 demo data

## Files created or modified
- Docs: PROJECT_PLAN.md, TECHNICAL_DECISIONS.md, DEVELOPMENT_PROGRESS.md, .gitignore
- Backend: entity, repository, dto, service, controller, exception packages for League, Team, Player
- Migrations: V1 schema, V2 leagues, V3 teams, V4 players

## Tests performed
- Manual endpoint checks in the browser for leagues, teams, players (reported by developer)
- No automated tests yet

## Known errors
None. Lessons: run Git only from the root folder; `setx` affects only new terminals.

## Remaining tasks
- Matches (in progress), standings, news, comments, favorites, user profiles
- Phase 5 security (JWT), Phase 6-7 frontend, Phase 8 football API sync, Phase 9 tests, Phase 10 deployment
- Replace the local dev database password before any deployment

## Exact next step
Add FootballMatch entity, repository, DTO, service, controller and V5 demo data; test /api/matches.
