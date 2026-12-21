INSERT INTO players (team_id, name, position, nationality, date_of_birth, shirt_number, source)
SELECT t.id, p.name, p.position, 'Demoland', p.dob, p.shirt, 'DEMO'
FROM (
    SELECT 'Demo United' AS team, 'Alex Demo'   AS name, 'Goalkeeper' AS position, DATE '1996-03-14' AS dob, 1  AS shirt UNION ALL
    SELECT 'Demo United',         'Sam Sample',            'Defender',               DATE '1998-07-02',        4 UNION ALL
    SELECT 'Demo United',         'Jordan Test',           'Midfielder',             DATE '2000-11-23',        8 UNION ALL
    SELECT 'Demo United',         'Chris Placeholder',     'Forward',                DATE '1999-01-30',        9 UNION ALL
    SELECT 'Demo City',           'Taylor Mock',           'Goalkeeper',             DATE '1995-05-09',        1 UNION ALL
    SELECT 'Demo City',           'Morgan Example',        'Defender',               DATE '1997-09-17',        5 UNION ALL
    SELECT 'Demo City',           'Riley Fixture',         'Midfielder',             DATE '2001-02-12',        10 UNION ALL
    SELECT 'Demo City',           'Casey Dummy',           'Forward',                DATE '1998-12-05',        11
) p
JOIN teams t ON t.name = p.team AND t.source = 'DEMO';