package com.footballhub.service;

import com.footballhub.dto.MatchResponse;
import com.footballhub.exception.ResourceNotFoundException;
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

    public MatchService(MatchRepository matchRepository, TeamRepository teamRepository) {
        this.matchRepository = matchRepository;
        this.teamRepository = teamRepository;
    }

    public List<MatchResponse> search(Long leagueId, String status) {
        String normalized = (status == null || status.isBlank()) ? null : status.trim().toUpperCase();
        return matchRepository.search(leagueId, normalized).stream().map(MatchResponse::from).toList();
    }

    public MatchResponse findById(Long id) {
        return matchRepository.findDetailedById(id)
                .map(MatchResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Match not found: " + id));
    }

    public List<MatchResponse> findByTeam(Long teamId) {
        if (!teamRepository.existsById(teamId)) {
            throw new ResourceNotFoundException("Team not found: " + teamId);
        }
        return matchRepository.findByTeam(teamId).stream().map(MatchResponse::from).toList();
    }
}