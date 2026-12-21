package com.footballhub.dto;

import com.footballhub.entity.FootballMatch;
import java.time.Instant;

public record MatchResponse(Long id, Long leagueId, String leagueName, String season,
                            Short matchday, Instant kickoffAt, String status,
                            Long homeTeamId, String homeTeamName,
                            Long awayTeamId, String awayTeamName,
                            Short homeScore, Short awayScore,
                            String source, Instant lastSyncedAt) {

    public static MatchResponse from(FootballMatch m) {
        return new MatchResponse(m.getId(), m.getLeague().getId(), m.getLeague().getName(),
                m.getSeason(), m.getMatchday(), m.getKickoffAt(), m.getStatus(),
                m.getHomeTeam().getId(), m.getHomeTeam().getName(),
                m.getAwayTeam().getId(), m.getAwayTeam().getName(),
                m.getHomeScore(), m.getAwayScore(), m.getSource(), m.getLastSyncedAt());
    }
}