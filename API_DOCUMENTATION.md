# API Documentation

Base URL (local): `http://localhost:8080`
Status: public read endpoints for football data, registration and login, and admin-only write endpoints for leagues and teams. Write endpoints for players, matches and news are not implemented yet. Any request not listed as public requires a valid token.

Errors use Spring's `ProblemDetail` format, e.g. `404` with `{"status":404,"detail":"League not found: 999",...}`.

All football resources include `source` (`DEMO` or `API`) and `lastSyncedAt`.

## Leagues
| Method | Path | Description |
|---|---|---|
| GET | /api/leagues | List all leagues |
| GET | /api/leagues/{id} | One league (404 if missing) |
| GET | /api/leagues/{leagueId}/teams | Teams in a league (404 if league missing) |
| POST | /api/leagues | **Admin.** Body: `name` (required), `code`, `country`, `logoUrl`. 201, source MANUAL |
| PUT | /api/leagues/{id} | **Admin.** Same body. 200 / 404 |
| DELETE | /api/leagues/{id} | **Admin.** 204 / 404. Also deletes its matches and standings |
| PUT | /api/leagues/{leagueId}/teams/{teamId}?season=2026/27 | **Admin.** Add a team to a league for a season. 204 |
| DELETE | /api/leagues/{leagueId}/teams/{teamId}?season=2026/27 | **Admin.** Remove it. 204 |

## Teams
| Method | Path | Description |
|---|---|---|
| GET | /api/teams | List all teams |
| GET | /api/teams/{id} | One team |
| GET | /api/teams/{teamId}/players | Players of a team |
| GET | /api/teams/{teamId}/matches | Home and away matches of a team |
| POST | /api/teams | **Admin.** Body: `name` (required), `shortName`, `tla`, `country`, `foundedYear` (1800-2100), `stadium`, `logoUrl`. 201, source MANUAL |
| PUT | /api/teams/{id} | **Admin.** Same body. 200 / 404 |
| DELETE | /api/teams/{id} | **Admin.** 204 / 404 / 409 if the team has matches |

## Players
| Method | Path | Description |
|---|---|---|
| GET | /api/players | List all players |
| GET | /api/players/{id} | One player |

## Matches
| Method | Path | Description |
|---|---|---|
| GET | /api/matches | All matches, ordered by kickoff. Optional filters: `leagueId`, `status` |
| GET | /api/matches/{id} | One match with league and team names |

`kickoffAt` is an ISO-8601 UTC instant (ends in `Z`). Status values: SCHEDULED, TIMED, IN_PLAY, PAUSED, FINISHED, POSTPONED, SUSPENDED, CANCELLED.

## Standings (computed from finished matches — see TECHNICAL_DECISIONS TD-010)
| Method | Path | Description |
|---|---|---|
| GET | /api/leagues/{leagueId}/standings | Computed table; optional `season` (default: latest) |

## News
| Method | Path | Description |
|---|---|---|
| GET | /api/news | Published articles, newest first. Optional: `leagueId`, `teamId`, `page` (default 0), `size` (default 10, max 50) |
| GET | /api/news/{slug} | One published article with full `content` (404 if missing or unpublished) |

The list returns `{content, page, size, totalElements, totalPages}`. Unpublished drafts are never returned.

## Authentication
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | public | Body: `username`, `email`, `password`, optional `displayName`. 201 with the user (role USER). 400 on invalid input, 409 if username or email exists |
| POST | /api/auth/login | public | Body: `username`, `password`. 200 with `accessToken`, `tokenType` (Bearer), `expiresInSeconds`, `user`. 401 "Invalid username or password" |
| GET | /api/auth/me | Bearer token | The logged-in user. 401 without a valid token |

Send the token as `Authorization: Bearer <accessToken>`. Tokens last 60 minutes.

## Health
| GET | /actuator/health | `{"status":"UP"}` |
