package com.footballhub.service;

import com.footballhub.dto.TeamResponse;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.LeagueRepository;
import com.footballhub.repository.TeamRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class TeamService {

    private final TeamRepository teamRepository;
    private final LeagueRepository leagueRepository;

    public TeamService(TeamRepository teamRepository, LeagueRepository leagueRepository) {
        this.teamRepository = teamRepository;
        this.leagueRepository = leagueRepository;
    }

    public List<TeamResponse> findAll() {
        return teamRepository.findAll().stream().map(TeamResponse::from).toList();
    }

    public TeamResponse findById(Long id) {
        return teamRepository.findById(id)
                .map(TeamResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Team not found: " + id));
    }

    public List<TeamResponse> findByLeague(Long leagueId) {
        if (!leagueRepository.existsById(leagueId)) {
            throw new ResourceNotFoundException("League not found: " + leagueId);
        }
        return teamRepository.findByLeagueId(leagueId).stream().map(TeamResponse::from).toList();
    }
}