# FOOTBALL HUB — Project Plan

## 1. Vision
A modern football platform where users discover leagues, clubs and players, track fixtures and standings, read news, save favorites and join discussions.

## 2. Scope

### Version 1 (must have)
- Registration, login, profiles; roles: USER, ADMIN
- Leagues, teams, players
- Fixtures, results, standings
- News articles and comments
- Favorites (teams, leagues, players)
- Dashboard and admin panel
- Football data synced from an external provider (clearly labeled, with sync timestamp)

### Later (if time allows)
- Near-live scores (needs a paid provider tier for true live data)
- Notifications, social login, player comparison

### Data honesty rule
Every record carries a `source` field (`API` or `DEMO`). The UI must label demo data and must never present delayed or sample data as live.

## 3. Architecture

```
React (Vite, React Router, Axios, Context API)
        | REST + JWT
        v
Spring Boot 3 (Java 17+)
  controller -> service -> repository -> MySQL 8
  dto, mapper, security, config, exception, validation
  integration (FootballDataProvider interface + adapters + cache)
        |
        v
External football API (key in environment variable)
```

### Backend packages
`controller`, `service`, `repository`, `entity`, `dto`, `mapper`, `security`, `config`, `exception`, `validation`, `integration`

### Frontend structure (planned)
`src/api` (Axios), `src/context` (auth), `src/components` (reusable), `src/pages`, `src/layouts`, `src/hooks`, `src/styles`

## 4. Database design (high level)

| Table | Purpose | Key relationships |
|---|---|---|
| users | Accounts | many-to-many roles |
| roles | USER, ADMIN | via user_roles |
| user_roles | Join table | users, roles |
| leagues | Competitions | has many teams, matches, standings |
| teams | Clubs | belongs to league(s); has many players |
| players | Squad members | belongs to team |
| matches | Fixtures/results | league, home_team, away_team (both FK to teams) |
| standings | League table rows | unique (league, season, team) |
| news_articles | News | author (user), optional league/team |
| comments | Discussions | user, article, optional parent comment |
| favorite_teams / favorite_leagues / favorite_players | Favorites | user + entity, unique pair |

Sync columns on leagues, teams, players, matches: `external_id`, `source`, `last_synced_at`.

Constraints: foreign keys everywhere, unique email/username, unique favorite pairs, unique standings row, indexes on match date, match status, league/season, and foreign keys used in filters.

## 5. Phases
1. Planning and architecture (current)
2. Environment and project setup
3. Database development (Flyway migrations)
4. Backend development
5. Authentication and security
6. Frontend development
7. Frontend/backend integration
8. Football API integration
9. Testing and QA
10. Finalization and deployment

## 6. Definition of done for any task
Implemented, run, tested, errors fixed or documented, and DEVELOPMENT_PROGRESS.md updated.
