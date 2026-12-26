package com.footballhub.service;

import com.footballhub.dto.PlayerRequest;
import com.footballhub.dto.PlayerResponse;
import com.footballhub.entity.Player;
import com.footballhub.exception.BadRequestException;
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
                .orElseThrow(() -> playerNotFound(id));
    }

    public List<PlayerResponse> findByTeam(Long teamId) {
        if (!teamRepository.existsById(teamId)) {
            throw new ResourceNotFoundException("Team not found: " + teamId);
        }
        return playerRepository.findByTeamIdOrderByNameAsc(teamId).stream()
                .map(PlayerResponse::from).toList();
    }

    @Transactional
    public PlayerResponse create(PlayerRequest r) {
        requireTeamIfGiven(r.teamId());
        Player player = new Player(r.teamId(), r.name().trim(), blankToNull(r.position()),
                blankToNull(r.nationality()), r.dateOfBirth(), r.shirtNumber(),
                blankToNull(r.photoUrl()));
        return PlayerResponse.from(playerRepository.save(player));
    }

    @Transactional
    public PlayerResponse update(Long id, PlayerRequest r) {
        Player player = playerRepository.findById(id).orElseThrow(() -> playerNotFound(id));
        requireTeamIfGiven(r.teamId());
        player.update(r.teamId(), r.name().trim(), blankToNull(r.position()),
                blankToNull(r.nationality()), r.dateOfBirth(), r.shirtNumber(),
                blankToNull(r.photoUrl()));
        return PlayerResponse.from(playerRepository.saveAndFlush(player));
    }

    @Transactional
    public void delete(Long id) {
        if (!playerRepository.existsById(id)) {
            throw playerNotFound(id);
        }
        playerRepository.deleteById(id);
    }

    private void requireTeamIfGiven(Long teamId) {
        if (teamId != null && !teamRepository.existsById(teamId)) {
            throw new BadRequestException("Team not found: " + teamId);
        }
    }

    private static ResourceNotFoundException playerNotFound(Long id) {
        return new ResourceNotFoundException("Player not found: " + id);
    }

    private static String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}