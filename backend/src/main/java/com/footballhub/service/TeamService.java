package com.footballhub.service;

import com.footballhub.dto.TeamRequest;
import com.footballhub.dto.TeamResponse;
import com.footballhub.entity.Team;
import com.footballhub.exception.ConflictException;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.LeagueRepository;
import com.footballhub.repository.MatchRepository;
import com.footballhub.repository.TeamRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class TeamService {

    private final TeamRepository teamRepository;
    private final LeagueRepository leagueRepository;
    private final MatchRepository matchRepository;

    public TeamService(TeamRepository teamRepository, LeagueRepository leagueRepository,
                       MatchRepository matchRepository) {
        this.teamRepository = teamRepository;
        this.leagueRepository = leagueRepository;
        this.matchRepository = matchRepository;
    }

    public List<TeamResponse> findAll() {
        return teamRepository.findAll().stream().map(TeamResponse::from).toList();
    }

    public TeamResponse findById(Long id) {
        return teamRepository.findById(id)
                .map(TeamResponse::from)
                .orElseThrow(() -> teamNotFound(id));
    }

    public List<TeamResponse> findByLeague(Long leagueId) {
        requireLeague(leagueId);
        return teamRepository.findByLeagueId(leagueId).stream().map(TeamResponse::from).toList();
    }

    @Transactional
    public TeamResponse create(TeamRequest r) {
        Team team = new Team(r.name().trim(), blankToNull(r.shortName()), blankToNull(r.tla()),
                blankToNull(r.country()), r.foundedYear(), blankToNull(r.stadium()),
                blankToNull(r.logoUrl()));
        return TeamResponse.from(teamRepository.save(team));
    }

    @Transactional
    public TeamResponse update(Long id, TeamRequest r) {
        Team team = teamRepository.findById(id).orElseThrow(() -> teamNotFound(id));
        team.update(r.name().trim(), blankToNull(r.shortName()), blankToNull(r.tla()),
                blankToNull(r.country()), r.foundedYear(), blankToNull(r.stadium()),
                blankToNull(r.logoUrl()));
        return TeamResponse.from(teamRepository.saveAndFlush(team));
    }

    @Transactional
    public void delete(Long id) {
        if (!teamRepository.existsById(id)) {
            throw teamNotFound(id);
        }
        if (matchRepository.countByTeam(id) > 0) {
            throw new ConflictException("Team has matches and cannot be deleted");
        }
        teamRepository.deleteById(id);
    }

    @Transactional
    public void addToLeague(Long leagueId, Long teamId, String season) {
        requireLeague(leagueId);
        requireTeam(teamId);
        teamRepository.addToLeague(leagueId, teamId, season);
    }

    @Transactional
    public void removeFromLeague(Long leagueId, Long teamId, String season) {
        requireLeague(leagueId);
        requireTeam(teamId);
        teamRepository.removeFromLeague(leagueId, teamId, season);
    }

    private void requireLeague(Long leagueId) {
        if (!leagueRepository.existsById(leagueId)) {
            throw new ResourceNotFoundException("League not found: " + leagueId);
        }
    }

    private void requireTeam(Long teamId) {
        if (!teamRepository.existsById(teamId)) {
            throw teamNotFound(teamId);
        }
    }

    private static ResourceNotFoundException teamNotFound(Long id) {
        return new ResourceNotFoundException("Team not found: " + id);
    }

    private static String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}