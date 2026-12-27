package com.footballhub.service;

import com.footballhub.dto.MatchRequest;
import com.footballhub.dto.MatchResponse;
import com.footballhub.entity.FootballMatch;
import com.footballhub.entity.League;
import com.footballhub.entity.Team;
import com.footballhub.exception.BadRequestException;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.LeagueRepository;
import com.footballhub.repository.MatchRepository;
import com.footballhub.repository.TeamRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class MatchService {

    private final MatchRepository matchRepository;
    private final TeamRepository teamRepository;
    private final LeagueRepository leagueRepository;

    public MatchService(MatchRepository matchRepository, TeamRepository teamRepository,
                        LeagueRepository leagueRepository) {
        this.matchRepository = matchRepository;
        this.teamRepository = teamRepository;
        this.leagueRepository = leagueRepository;
    }

    public List<MatchResponse> search(Long leagueId, String status) {
        String normalized = (status == null || status.isBlank()) ? null : status.trim().toUpperCase();
        return matchRepository.search(leagueId, normalized).stream().map(MatchResponse::from).toList();
    }

    public MatchResponse findById(Long id) {
        return matchRepository.findDetailedById(id)
                .map(MatchResponse::from)
                .orElseThrow(() -> matchNotFound(id));
    }

    public List<MatchResponse> findByTeam(Long teamId) {
        if (!teamRepository.existsById(teamId)) {
            throw new ResourceNotFoundException("Team not found: " + teamId);
        }
        return matchRepository.findByTeam(teamId).stream().map(MatchResponse::from).toList();
    }

    @Transactional
    public MatchResponse create(MatchRequest r) {
        checkRules(r);
        FootballMatch match = new FootballMatch(league(r.leagueId()), r.season(), r.matchday(),
                r.kickoffAt(), r.status(), team(r.homeTeamId()), team(r.awayTeamId()),
                r.homeScore(), r.awayScore());
        return MatchResponse.from(matchRepository.save(match));
    }

    @Transactional
    public MatchResponse update(Long id, MatchRequest r) {
        FootballMatch match = matchRepository.findById(id).orElseThrow(() -> matchNotFound(id));
        checkRules(r);
        match.update(league(r.leagueId()), r.season(), r.matchday(), r.kickoffAt(), r.status(),
                team(r.homeTeamId()), team(r.awayTeamId()), r.homeScore(), r.awayScore());
        return MatchResponse.from(matchRepository.saveAndFlush(match));
    }

    @Transactional
    public void delete(Long id) {
        if (!matchRepository.existsById(id)) {
            throw matchNotFound(id);
        }
        matchRepository.deleteById(id);
    }

    private void checkRules(MatchRequest r) {
        if (r.homeTeamId().equals(r.awayTeamId())) {
            throw new BadRequestException("Home and away team must be different");
        }
        if ((r.homeScore() == null) != (r.awayScore() == null)) {
            throw new BadRequestException("Give both scores or neither");
        }
        if ("FINISHED".equals(r.status()) && r.homeScore() == null) {
            throw new BadRequestException("A finished match needs both scores");
        }
    }

    private League league(Long id) {
        return leagueRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("League not found: " + id));
    }

    private Team team(Long id) {
        return teamRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("Team not found: " + id));
    }

    private static ResourceNotFoundException matchNotFound(Long id) {
        return new ResourceNotFoundException("Match not found: " + id);
    }
}