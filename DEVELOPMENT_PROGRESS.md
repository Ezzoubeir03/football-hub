# Development Progress

**Last updated:** 2026-12-20

## Current phase
Phase 3 — Database development

## Current working feature
Database creation, Flyway migration V1, backend-to-MySQL connectivity

## Completed tasks
- Phase 1: planning, architecture, provider evaluation (PROJECT_PLAN.md, TECHNICAL_DECISIONS.md)
- Phase 2: environment check (Java 17, Maven 3.9, Node 22, npm 10, MySQL 8.0.44, Git 2.49); JAVA_HOME fixed to Temurin 17; Spring Boot backend and Vite React frontend created; developer reported both apps start (verified by the developer, not by the AI agent)
- Phase 3 (partly): V1 migration written and syntax-checked

## Files created or modified
- PROJECT_PLAN.md, TECHNICAL_DECISIONS.md, DEVELOPMENT_PROGRESS.md
- backend/ (Spring Initializr: web, validation, actuator)
- frontend/ (Vite + React, react-router-dom, axios)
- backend/src/main/resources/db/migration/V1__create_schema.sql (to be added by developer)

## Tests performed
- V1__create_schema.sql executed on MariaDB in the AI agent's sandbox: 14 tables created, roles seeded, CHECK constraints rejected a team playing itself and an invalid `source` value. This is NOT a MySQL 8 test.
- Not yet run: migration on the developer's MySQL 8, Spring Boot startup with database.

## Known errors
None known.

## Remaining tasks
- Create database and app user; add JPA, MySQL, Flyway dependencies; configure datasource via env vars; run backend and confirm Flyway applied V1
- Phase 4 onward (see PROJECT_PLAN.md)

## Exact next step
Run the Phase 3 setup steps, start the backend, and confirm the 14 tables exist in MySQL Workbench or the mysql client.
