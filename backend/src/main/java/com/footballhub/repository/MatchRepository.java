package com.footballhub.repository;

import com.footballhub.entity.FootballMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface MatchRepository extends JpaRepository<FootballMatch, Long> {

    @Query("""
            select m from FootballMatch m
            join fetch m.league join fetch m.homeTeam join fetch m.awayTeam
            where (:leagueId is null or m.league.id = :leagueId)
              and (:status is null or m.status = :status)
            order by m.kickoffAt
            """)
    List<FootballMatch> search(@Param("leagueId") Long leagueId, @Param("status") String status);

    @Query("""
            select m from FootballMatch m
            join fetch m.league join fetch m.homeTeam join fetch m.awayTeam
            where m.homeTeam.id = :teamId or m.awayTeam.id = :teamId
            order by m.kickoffAt
            """)
    List<FootballMatch> findByTeam(@Param("teamId") Long teamId);

    @Query("""
            select m from FootballMatch m
            join fetch m.league join fetch m.homeTeam join fetch m.awayTeam
            where m.id = :id
            """)
    Optional<FootballMatch> findDetailedById(@Param("id") Long id);

        @Query("""
            select m from FootballMatch m
            join fetch m.homeTeam join fetch m.awayTeam
            where m.league.id = :leagueId and m.season = :season and m.status = 'FINISHED'
              and m.homeScore is not null and m.awayScore is not null
            """)
    List<FootballMatch> findFinished(@Param("leagueId") Long leagueId, @Param("season") String season);

        @Query("select count(m) from FootballMatch m "
            + "where m.homeTeam.id = :teamId or m.awayTeam.id = :teamId")
    long countByTeam(@Param("teamId") Long teamId);
}