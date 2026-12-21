# Football Hub

A full-stack football platform: leagues, clubs, players, fixtures and results, standings, news, favorites and discussions.

**Status:** in development (Phase 4 — backend API). Football data in the database is currently clearly marked `DEMO` sample data, not real or live data.

## Tech stack
- Backend: Java 17, Spring Boot 4, Spring Data JPA, Flyway, Maven
- Database: MySQL 8
- Frontend: React (Vite), React Router, Axios
- Planned: Spring Security + JWT, Swagger/OpenAPI, JUnit 5, Mockito

## Prerequisites
Java 17 (with `JAVA_HOME` pointing to it), Maven (or the included `mvnw`), Node 18+, MySQL 8, Git.

## Run locally

### 1. Database
```sql
CREATE DATABASE football_hub CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE USER 'football_hub_app'@'localhost' IDENTIFIED BY '<choose-a-password>';
GRANT ALL PRIVILEGES ON football_hub.* TO 'football_hub_app'@'localhost';
```
Flyway creates the tables automatically on first start.

### 2. Backend
```
set DB_USERNAME=football_hub_app
set DB_PASSWORD=<your-password>
cd backend
mvnw.cmd spring-boot:run
```
Health check: http://localhost:8080/actuator/health

### 3. Frontend
```
cd frontend
npm install
npm run dev
```

## Project documents
- PROJECT_PLAN.md — scope, architecture, phases
- TECHNICAL_DECISIONS.md — why things are built the way they are
- DEVELOPMENT_PROGRESS.md — current state and exact next step
- API_DOCUMENTATION.md — REST endpoints

## Data honesty
Every football record has a `source` of `API` (synced from a provider) or `DEMO` (sample data). The UI must always label demo data and never present it as live.
