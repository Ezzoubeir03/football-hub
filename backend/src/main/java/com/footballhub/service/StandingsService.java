package com.footballhub.service;

import com.footballhub.dto.StandingResponse;
import com.footballhub.entity.FootballMatch;
import com.footballhub.entity.Team;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.LeagueRepository;
import com.footballhub.repository.MatchRepository;
import com.footballhub.repository.TeamRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(readOnly = true)
public class StandingsService {

    private final LeagueRepository leagueRepository;
    private final TeamRepository teamRepository;
    private final MatchRepository matchRepository;

    public StandingsService(LeagueRepository leagueRepository, TeamRepository teamRepository,
                            MatchRepository matchRepository) {
        this.leagueRepository = leagueRepository;
        this.teamRepository = teamRepository;
        this.matchRepository = matchRepository;
    }

    public List<StandingResponse> forLeague(Long leagueId, String season) {
        if (!leagueRepository.existsById(leagueId)) {
            throw new ResourceNotFoundException("League not found: " + leagueId);
        }
        String resolvedSeason = (season == null || season.isBlank())
                ? teamRepository.findLatestSeason(leagueId)
                : season.trim();
        if (resolvedSeason == null) {
            return List.of();
        }

        Map<Long, Row> rows = new LinkedHashMap<>();
        for (Team t : teamRepository.findByLeagueIdAndSeason(leagueId, resolvedSeason)) {
            rows.put(t.getId(), new Row(t.getId(), t.getName()));
        }
        for (FootballMatch m : matchRepository.findFinished(leagueId, resolvedSeason)) {
            Row home = rows.computeIfAbsent(m.getHomeTeam().getId(),
                    id -> new Row(id, m.getHomeTeam().getName()));
            Row away = rows.computeIfAbsent(m.getAwayTeam().getId(),
                    id -> new Row(id, m.getAwayTeam().getName()));
            int homeGoals = m.getHomeScore();
            int awayGoals = m.getAwayScore();
            home.record(homeGoals, awayGoals);
            away.record(awayGoals, homeGoals);
        }

        List<Row> sorted = new ArrayList<>(rows.values());
        sorted.sort((a, b) -> {
            int c = Integer.compare(b.points(), a.points());
            if (c != 0) return c;
            c = Integer.compare(b.goalDifference(), a.goalDifference());
            if (c != 0) return c;
            c = Integer.compare(b.goalsFor, a.goalsFor);
            if (c != 0) return c;
            return a.name.compareToIgnoreCase(b.name);
        });

        List<StandingResponse> result = new ArrayList<>();
        for (int i = 0; i < sorted.size(); i++) {
            Row r = sorted.get(i);
            result.add(new StandingResponse(i + 1, r.teamId, r.name, r.played, r.won, r.draw,
                    r.lost, r.goalsFor, r.goalsAgainst, r.goalDifference(), r.points()));
        }
        return result;
    }

    private static class Row {
        final Long teamId;
        final String name;
        int played, won, draw, lost, goalsFor, goalsAgainst;

        Row(Long teamId, String name) {
            this.teamId = teamId;
            this.name = name;
        }

        void record(int scored, int conceded) {
            played++;
            goalsFor += scored;
            goalsAgainst += conceded;
            if (scored > conceded) won++;
            else if (scored == conceded) draw++;
            else lost++;
        }

        int points() { return won * 3 + draw; }
        int goalDifference() { return goalsFor - goalsAgainst; }
    }
}