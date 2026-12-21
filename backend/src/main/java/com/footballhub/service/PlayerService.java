package com.footballhub.service;

import com.footballhub.dto.PlayerResponse;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.PlayerRepository;
import com.footballhub.repository.TeamRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class PlayerService {

    private final PlayerRepository playerRepository;
    private final TeamRepository teamRepository;

    public PlayerService(PlayerRepository playerRepository, TeamRepository teamRepository) {
        this.playerRepository = playerRepository;
        this.teamRepository = teamRepository;
    }

    public List<PlayerResponse> findAll() {
        return playerRepository.findAll().stream().map(PlayerResponse::from).toList();
    }

    public PlayerResponse findById(Long id) {
        return playerRepository.findById(id)
                .map(PlayerResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Player not found: " + id));
    }

    public List<PlayerResponse> findByTeam(Long teamId) {
        if (!teamRepository.existsById(teamId)) {
            throw new ResourceNotFoundException("Team not found: " + teamId);
        }
        return playerRepository.findByTeamIdOrderByNameAsc(teamId).stream()
                .map(PlayerResponse::from).toList();
    }
}