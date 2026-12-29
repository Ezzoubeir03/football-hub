# Technical Decisions

## TD-001 — Primary football data provider: football-data.org
- **Status:** Accepted
- **Why:** Free tier is rate-limited per minute (10 requests/minute) rather than per day, covers 12 major competitions, and suits scheduled sync plus caching.
- **Trade-offs:** Basic data depth (scores, fixtures, tables, lineups). Free tier has a delay on match events, so the UI labels match data as delayed and never as live. Free tier terms are reported as personal/educational use; verify the provider's terms before any commercial use.
- **Alternative kept open:** API-Football (100 requests/day on free tier, richer statistics) as an optional second adapter.
- **Design consequence:** All provider code sits behind a `FootballDataProvider` interface in the `integration` package. Services never depend on a vendor.
- **Verify again in Phase 8:** free-tier limits and competitions can change.

## TD-002 — Frontend tooling: Vite
- **Status:** Accepted
- **Why:** Create React App is no longer maintained. Vite is fast, simple and the standard choice for new React projects.

## TD-003 — Database migrations: Flyway
- **Status:** Accepted
- **Why:** Versioned SQL migrations keep schema changes reviewable and reproducible. Hibernate `ddl-auto` will be set to `validate`, not `update`, so entities and schema must match.

## TD-004 — JWT handling
- **Status:** Accepted for the learning phase; revisit in Phase 5
- **Decision:** Keep the access token in memory (React state), with a refresh token in an httpOnly cookie to be added later.
- **Why:** Avoids storing tokens in localStorage, where any XSS flaw could read them.
- **Trade-off:** In-memory tokens are lost on page refresh until the refresh-cookie flow exists. We will explain and decide the final flow in Phase 5.

## TD-005 — Secrets
- **Decision:** No credentials in source control. Database password, JWT secret and API keys come from environment variables; the repo contains only a `.env.example`.

## TD-006 — Languages
- Backend: Java only. Frontend: JavaScript only. No Kotlin.

## TD-007 — Spring Boot 4.1.x on Java 17
- **Status:** Accepted
- **Why:** Latest stable line at project start. Java 17 is the minimum and our baseline. `JAVA_HOME` set to Temurin 17 so Maven and `java` agree.

## TD-008 — Dedicated database user, credentials via environment variables
- **Status:** Accepted
- **Decision:** App connects as `football_hub_app` (privileges only on `football_hub`), never as root. `DB_USERNAME` and `DB_PASSWORD` come from environment variables.

## TD-009 — Schema design choices (V1)
- `league_teams` join table (not in the original table list): a team can play in several leagues and changes league across seasons.
- `source` column (`API`/`DEMO`) on leagues, teams, players, matches, standings, enforced by CHECK constraints.
- Kickoff column is named `kickoff_at` because `utc_date` is a reserved word in MySQL.
- Match status is a VARCHAR with a CHECK constraint (not a MySQL ENUM), to keep JPA mapping and later changes simple.
- Deleting a team that has matches is blocked (`ON DELETE RESTRICT`); deleting a league removes its matches and standings; deleting a user removes their comments and favorites but keeps their news articles (`author_id` set to NULL).
- Favorites use composite primary keys, so duplicates are impossible.
- Hibernate `ddl-auto=validate`: Flyway owns the schema.

## TD-010 — Standings computed from finished matches (ACCEPTED)
- Computed on request from FINISHED matches: 3 points per win, 1 per draw; order by points, goal difference, goals scored, then team name.
- The `standings` table stays unused until Phase 8, when it will hold provider-synced tables.
- Trade-off: always consistent with results, but cannot represent rules the data lacks (point deductions, head-to-head tie-breaks) and is recalculated on every request (fine at this scale; cache later if needed).

## TD-011 — Authentication: Spring Security with JWT (Spring's built-in support)
- **Status:** Accepted
- Library: `spring-boot-starter-security-oauth2-resource-server` (Spring Boot 4 name). No third-party JWT library.
- Token: HS256, issuer `football-hub`, claims `sub` (user id), `username`, `roles`; lifetime 60 minutes (`app.jwt.expiration-minutes`).
- Secret: `JWT_SECRET` environment variable (min 32 chars). If missing, a temporary random key is generated at startup and a warning is logged (tokens die on restart). No secret is stored in code.
- No refresh token for now (revisit in Phase 10). Access token kept in memory on the frontend (see TD-004).
- Login by username only; wrong user and wrong password give the same 401 message. Failed-login rate limiting is not implemented yet (Phase 10).
- CSRF disabled because the API is stateless and uses a Bearer header, not cookies.

## TD-012 — Users and the first admin
- Registration gives the `USER` role. The first admin is created at startup from `FH_ADMIN_USERNAME`, `FH_ADMIN_EMAIL`, `FH_ADMIN_PASSWORD` if set and if the user does not exist. Passwords 8-72 chars, stored with BCrypt.

## TD-013 — `MANUAL` data source and admin-only writes
- **Status:** Accepted
- Records entered by an administrator have `source = 'MANUAL'` (migration V7 widened the CHECK constraints on leagues, teams, players and matches). The UI must label them as admin-added, never as demo or API data.
- Write endpoints (POST/PUT/DELETE) require the `ADMIN` role. Reads stay public. Rules are per resource in `SecurityConfig` (leagues, teams done; players, matches, news to follow).
- Deleting a league cascades to its matches, standings, league links and favorites. A team that has matches cannot be deleted (409).
- Teams are linked to leagues per season through `league_teams` (PUT/DELETE /api/leagues/{leagueId}/teams/{teamId}?season=2026/27).
- Known limitation: roles are stored inside the JWT, so a role change takes effect only at the next login (token lifetime 60 minutes).

## TD-014 — Frontend foundation (Phase 6)
- **Status:** Accepted
- Stack as in the master prompt: React, JavaScript, React Router, Axios, plain CSS3 (no UI library, no Tailwind/Bootstrap), Context API for auth (to come).
- Development: Vite proxies `/api` to the backend on port 8080, so no CORS configuration is needed in development. Production CORS/reverse proxy is decided in Phase 10.
- Design system: CSS variables in `src/index.css` (dark theme, green accent), Inter font via `@fontsource-variable/inter`, system font fallback.
- Structure: `src/api` (Axios client + endpoint functions), `src/hooks` (`useFetch`), `src/components` (reusable UI), `src/pages`, `src/utils`.
- Every record shows its data source with a badge (Demo data / Admin entry / Provider data). The dashboard shows a notice while demo matches are displayed.
- Logos: no images are bundled. Crests use the `logoUrl` from the API or fall back to initials. No third-party club logos are copied into the project (trademark/licence risk).
- Dashboard content (stats, latest results, fixtures, league tables, news) is a proposal by the developer agent, built only from existing endpoints.
