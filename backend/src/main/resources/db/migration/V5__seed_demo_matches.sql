INSERT INTO matches (league_id, season, matchday, kickoff_at, status,
                     home_team_id, away_team_id, home_score, away_score, source)
SELECT l.id, '2026/27', m.md, m.ko, m.st, h.id, a.id, m.hs, m.aws, 'DEMO'
FROM (
    SELECT 'DPD' AS lg, 1 AS md, TIMESTAMP '2026-08-15 15:00:00' AS ko, 'FINISHED' AS st, 'Demo United' AS home_name, 'Demo City' AS away_name, 2 AS hs, 1 AS aws UNION ALL
    SELECT 'DPD', 1, TIMESTAMP '2026-08-15 17:30:00', 'FINISHED',  'Demo Rovers',   'Demo Athletic', 0, 0 UNION ALL
    SELECT 'DPD', 2, TIMESTAMP '2026-08-22 15:00:00', 'FINISHED',  'Demo City',     'Demo Rovers',   3, 1 UNION ALL
    SELECT 'DPD', 2, TIMESTAMP '2026-08-22 17:30:00', 'FINISHED',  'Demo Athletic', 'Demo United',   1, 2 UNION ALL
    SELECT 'DPD', 3, TIMESTAMP '2027-01-03 15:00:00', 'SCHEDULED', 'Demo United',   'Demo Rovers',   NULL, NULL UNION ALL
    SELECT 'DPD', 3, TIMESTAMP '2027-01-03 17:30:00', 'SCHEDULED', 'Demo Athletic', 'Demo City',     NULL, NULL UNION ALL
    SELECT 'DCH', 1, TIMESTAMP '2026-08-16 15:00:00', 'FINISHED',  'Demo Wanderers','Demo Town',     1, 1 UNION ALL
    SELECT 'DCH', 2, TIMESTAMP '2027-01-04 15:00:00', 'SCHEDULED', 'Demo Town',     'Demo Athletic', NULL, NULL
) m
JOIN leagues l ON l.code = m.lg AND l.source = 'DEMO'
JOIN teams h ON h.name = m.home_name AND h.source = 'DEMO'
JOIN teams a ON a.name = m.away_name AND a.source = 'DEMO';