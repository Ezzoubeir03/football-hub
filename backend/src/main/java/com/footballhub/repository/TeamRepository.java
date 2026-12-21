package com.footballhub.repository;

import com.footballhub.entity.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface TeamRepository extends JpaRepository<Team, Long> {

    @Query(value = """
            SELECT DISTINCT t.* FROM teams t
            JOIN league_teams lt ON lt.team_id = t.id
            WHERE lt.league_id = :leagueId
            ORDER BY t.name
            """, nativeQuery = true)
    List<Team> findByLeagueId(@Param("leagueId") Long leagueId);

        @Query(value = """
            SELECT DISTINCT t.* FROM teams t
            JOIN league_teams lt ON lt.team_id = t.id
            WHERE lt.league_id = :leagueId AND lt.season = :season
            ORDER BY t.name
            """, nativeQuery = true)
    List<Team> findByLeagueIdAndSeason(@Param("leagueId") Long leagueId, @Param("season") String season);

    @Query(value = "SELECT MAX(season) FROM league_teams WHERE league_id = :leagueId", nativeQuery = true)
    String findLatestSeason(@Param("leagueId") Long leagueId);
}
