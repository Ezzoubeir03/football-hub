-- Allow records entered by an administrator (source = 'MANUAL') in addition to API and DEMO.
ALTER TABLE leagues DROP CONSTRAINT ck_leagues_source;
ALTER TABLE leagues ADD CONSTRAINT ck_leagues_source CHECK (source IN ('API', 'DEMO', 'MANUAL'));

ALTER TABLE teams DROP CONSTRAINT ck_teams_source;
ALTER TABLE teams ADD CONSTRAINT ck_teams_source CHECK (source IN ('API', 'DEMO', 'MANUAL'));

ALTER TABLE players DROP CONSTRAINT ck_players_source;
ALTER TABLE players ADD CONSTRAINT ck_players_source CHECK (source IN ('API', 'DEMO', 'MANUAL'));

ALTER TABLE matches DROP CONSTRAINT ck_matches_source;
ALTER TABLE matches ADD CONSTRAINT ck_matches_source CHECK (source IN ('API', 'DEMO', 'MANUAL'));
