-- Football Hub: initial schema (Flyway V1)
-- MySQL 8, InnoDB, utf8mb4

-- ---------- Security ----------
CREATE TABLE roles (
    id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    CONSTRAINT uq_roles_name UNIQUE (name)
) ENGINE=InnoDB;

CREATE TABLE users (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    username      VARCHAR(50)  NOT NULL,
    email         VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    display_name  VARCHAR(100) NULL,
    avatar_url    VARCHAR(500) NULL,
    enabled       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at    DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT uq_users_username UNIQUE (username),
    CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE=InnoDB;

CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles (id) ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT INTO roles (name) VALUES ('USER'), ('ADMIN');

-- ---------- Football data ----------
-- source = 'API' (synced from provider) or 'DEMO' (sample data, must be labeled in the UI)

CREATE TABLE leagues (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(150) NOT NULL,
    code           VARCHAR(20)  NULL,
    country        VARCHAR(100) NULL,
    logo_url       VARCHAR(500) NULL,
    external_id    VARCHAR(50)  NULL,
    source         VARCHAR(10)  NOT NULL DEFAULT 'DEMO',
    last_synced_at DATETIME(6)  NULL,
    created_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT uq_leagues_source_external UNIQUE (source, external_id),
    CONSTRAINT ck_leagues_source CHECK (source IN ('API', 'DEMO')),
    INDEX idx_leagues_name (name)
) ENGINE=InnoDB;

CREATE TABLE teams (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(150) NOT NULL,
    short_name     VARCHAR(60)  NULL,
    tla            VARCHAR(10)  NULL,
    country        VARCHAR(100) NULL,
    founded_year   SMALLINT     NULL,
    stadium        VARCHAR(150) NULL,
    logo_url       VARCHAR(500) NULL,
    external_id    VARCHAR(50)  NULL,
    source         VARCHAR(10)  NOT NULL DEFAULT 'DEMO',
    last_synced_at DATETIME(6)  NULL,
    created_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT uq_teams_source_external UNIQUE (source, external_id),
    CONSTRAINT ck_teams_source CHECK (source IN ('API', 'DEMO')),
    INDEX idx_teams_name (name)
) ENGINE=InnoDB;

-- A team can play in several leagues (domestic + European) and changes league by season.
CREATE TABLE league_teams (
    league_id BIGINT      NOT NULL,
    team_id   BIGINT      NOT NULL,
    season    VARCHAR(9)  NOT NULL,
    PRIMARY KEY (league_id, team_id, season),
    CONSTRAINT fk_league_teams_league FOREIGN KEY (league_id) REFERENCES leagues (id) ON DELETE CASCADE,
    CONSTRAINT fk_league_teams_team   FOREIGN KEY (team_id)   REFERENCES teams (id)   ON DELETE CASCADE,
    INDEX idx_league_teams_team (team_id)
) ENGINE=InnoDB;

CREATE TABLE players (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id        BIGINT       NULL,
    name           VARCHAR(150) NOT NULL,
    position       VARCHAR(40)  NULL,
    nationality    VARCHAR(100) NULL,
    date_of_birth  DATE         NULL,
    shirt_number   SMALLINT     NULL,
    photo_url      VARCHAR(500) NULL,
    external_id    VARCHAR(50)  NULL,
    source         VARCHAR(10)  NOT NULL DEFAULT 'DEMO',
    last_synced_at DATETIME(6)  NULL,
    created_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT uq_players_source_external UNIQUE (source, external_id),
    CONSTRAINT ck_players_source CHECK (source IN ('API', 'DEMO')),
    CONSTRAINT fk_players_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE SET NULL,
    INDEX idx_players_team (team_id),
    INDEX idx_players_name (name)
) ENGINE=InnoDB;

CREATE TABLE matches (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    league_id      BIGINT       NOT NULL,
    season         VARCHAR(9)   NOT NULL,
    matchday       SMALLINT     NULL,
    kickoff_at       DATETIME(0)  NOT NULL,
    status         VARCHAR(20)  NOT NULL DEFAULT 'SCHEDULED',
    home_team_id   BIGINT       NOT NULL,
    away_team_id   BIGINT       NOT NULL,
    home_score     SMALLINT     NULL,
    away_score     SMALLINT     NULL,
    external_id    VARCHAR(50)  NULL,
    source         VARCHAR(10)  NOT NULL DEFAULT 'DEMO',
    last_synced_at DATETIME(6)  NULL,
    created_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT uq_matches_source_external UNIQUE (source, external_id),
    CONSTRAINT ck_matches_source CHECK (source IN ('API', 'DEMO')),
    CONSTRAINT ck_matches_status CHECK (status IN ('SCHEDULED', 'TIMED', 'IN_PLAY', 'PAUSED', 'FINISHED', 'POSTPONED', 'SUSPENDED', 'CANCELLED')),
    CONSTRAINT ck_matches_different_teams CHECK (home_team_id <> away_team_id),
    CONSTRAINT fk_matches_league FOREIGN KEY (league_id)    REFERENCES leagues (id) ON DELETE CASCADE,
    CONSTRAINT fk_matches_home   FOREIGN KEY (home_team_id) REFERENCES teams (id)   ON DELETE RESTRICT,
    CONSTRAINT fk_matches_away   FOREIGN KEY (away_team_id) REFERENCES teams (id)   ON DELETE RESTRICT,
    INDEX idx_matches_league_season_date (league_id, season, kickoff_at),
    INDEX idx_matches_status (status),
    INDEX idx_matches_kickoff_at (kickoff_at),
    INDEX idx_matches_home (home_team_id),
    INDEX idx_matches_away (away_team_id)
) ENGINE=InnoDB;

CREATE TABLE standings (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    league_id       BIGINT      NOT NULL,
    season          VARCHAR(9)  NOT NULL,
    team_id         BIGINT      NOT NULL,
    position        SMALLINT    NOT NULL,
    played          SMALLINT    NOT NULL DEFAULT 0,
    won             SMALLINT    NOT NULL DEFAULT 0,
    draw            SMALLINT    NOT NULL DEFAULT 0,
    lost            SMALLINT    NOT NULL DEFAULT 0,
    goals_for       SMALLINT    NOT NULL DEFAULT 0,
    goals_against   SMALLINT    NOT NULL DEFAULT 0,
    goal_difference SMALLINT    NOT NULL DEFAULT 0,
    points          SMALLINT    NOT NULL DEFAULT 0,
    source          VARCHAR(10) NOT NULL DEFAULT 'DEMO',
    last_synced_at  DATETIME(6) NULL,
    CONSTRAINT uq_standings_league_season_team UNIQUE (league_id, season, team_id),
    CONSTRAINT ck_standings_source CHECK (source IN ('API', 'DEMO')),
    CONSTRAINT fk_standings_league FOREIGN KEY (league_id) REFERENCES leagues (id) ON DELETE CASCADE,
    CONSTRAINT fk_standings_team   FOREIGN KEY (team_id)   REFERENCES teams (id)   ON DELETE CASCADE,
    INDEX idx_standings_league_season_pos (league_id, season, position),
    INDEX idx_standings_team (team_id)
) ENGINE=InnoDB;

-- ---------- Content ----------
CREATE TABLE news_articles (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(255) NOT NULL,
    slug         VARCHAR(255) NOT NULL,
    summary      VARCHAR(500) NULL,
    content      MEDIUMTEXT   NOT NULL,
    image_url    VARCHAR(500) NULL,
    author_id    BIGINT       NULL,
    league_id    BIGINT       NULL,
    team_id      BIGINT       NULL,
    published    BOOLEAN      NOT NULL DEFAULT FALSE,
    published_at DATETIME(6)  NULL,
    created_at   DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at   DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT uq_news_slug UNIQUE (slug),
    CONSTRAINT fk_news_author FOREIGN KEY (author_id) REFERENCES users (id)   ON DELETE SET NULL,
    CONSTRAINT fk_news_league FOREIGN KEY (league_id) REFERENCES leagues (id) ON DELETE SET NULL,
    CONSTRAINT fk_news_team   FOREIGN KEY (team_id)   REFERENCES teams (id)   ON DELETE SET NULL,
    INDEX idx_news_published (published, published_at),
    INDEX idx_news_author (author_id),
    INDEX idx_news_league (league_id),
    INDEX idx_news_team (team_id)
) ENGINE=InnoDB;

CREATE TABLE comments (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    article_id BIGINT      NOT NULL,
    user_id    BIGINT      NOT NULL,
    parent_id  BIGINT      NULL,
    content    TEXT        NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT fk_comments_article FOREIGN KEY (article_id) REFERENCES news_articles (id) ON DELETE CASCADE,
    CONSTRAINT fk_comments_user    FOREIGN KEY (user_id)    REFERENCES users (id)         ON DELETE CASCADE,
    CONSTRAINT fk_comments_parent  FOREIGN KEY (parent_id)  REFERENCES comments (id)      ON DELETE CASCADE,
    INDEX idx_comments_article_created (article_id, created_at),
    INDEX idx_comments_user (user_id),
    INDEX idx_comments_parent (parent_id)
) ENGINE=InnoDB;

-- ---------- Favorites ----------
CREATE TABLE favorite_teams (
    user_id    BIGINT      NOT NULL,
    team_id    BIGINT      NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (user_id, team_id),
    CONSTRAINT fk_fav_teams_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_fav_teams_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE,
    INDEX idx_fav_teams_team (team_id)
) ENGINE=InnoDB;

CREATE TABLE favorite_leagues (
    user_id    BIGINT      NOT NULL,
    league_id  BIGINT      NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (user_id, league_id),
    CONSTRAINT fk_fav_leagues_user   FOREIGN KEY (user_id)   REFERENCES users (id)   ON DELETE CASCADE,
    CONSTRAINT fk_fav_leagues_league FOREIGN KEY (league_id) REFERENCES leagues (id) ON DELETE CASCADE,
    INDEX idx_fav_leagues_league (league_id)
) ENGINE=InnoDB;

CREATE TABLE favorite_players (
    user_id    BIGINT      NOT NULL,
    player_id  BIGINT      NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (user_id, player_id),
    CONSTRAINT fk_fav_players_user   FOREIGN KEY (user_id)   REFERENCES users (id)   ON DELETE CASCADE,
    CONSTRAINT fk_fav_players_player FOREIGN KEY (player_id) REFERENCES players (id) ON DELETE CASCADE,
    INDEX idx_fav_players_player (player_id)
) ENGINE=InnoDB;
