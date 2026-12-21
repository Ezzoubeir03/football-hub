INSERT INTO teams (name, short_name, tla, country, founded_year, stadium, source) VALUES
  ('Demo United',  'Demo Utd',   'DUT', 'Demoland', 1895, 'Demo Park',      'DEMO'),
  ('Demo City',    'Demo City',  'DCT', 'Demoland', 1880, 'Demo Arena',     'DEMO'),
  ('Demo Rovers',  'Rovers',     'DRV', 'Demoland', 1902, 'Rovers Ground',  'DEMO'),
  ('Demo Athletic','Athletic',   'DAT', 'Demoland', 1910, 'Athletic Field', 'DEMO'),
  ('Demo Wanderers','Wanderers', 'DWN', 'Demoland', 1925, 'Wanderers Lane', 'DEMO'),
  ('Demo Town',    'Demo Town',  'DTN', 'Demoland', 1930, 'Town Road',      'DEMO');

INSERT INTO league_teams (league_id, team_id, season)
SELECT l.id, t.id, '2026/27'
FROM leagues l JOIN teams t ON t.name IN ('Demo United','Demo City','Demo Rovers','Demo Athletic')
WHERE l.code = 'DPD' AND l.source = 'DEMO';

INSERT INTO league_teams (league_id, team_id, season)
SELECT l.id, t.id, '2026/27'
FROM leagues l JOIN teams t ON t.name IN ('Demo Wanderers','Demo Town','Demo Athletic')
WHERE l.code = 'DCH' AND l.source = 'DEMO';