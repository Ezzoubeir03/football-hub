package com.footballhub.controller;

import com.footballhub.dto.PlayerRequest;
import com.footballhub.dto.PlayerResponse;
import com.footballhub.service.PlayerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class PlayerController {

    private final PlayerService playerService;

    public PlayerController(PlayerService playerService) {
        this.playerService = playerService;
    }

    @GetMapping("/api/players")
    public List<PlayerResponse> list() {
        return playerService.findAll();
    }

    @GetMapping("/api/players/{id}")
    public PlayerResponse get(@PathVariable Long id) {
        return playerService.findById(id);
    }

    @GetMapping("/api/teams/{teamId}/players")
    public List<PlayerResponse> listByTeam(@PathVariable Long teamId) {
        return playerService.findByTeam(teamId);
    }

    @PostMapping("/api/players")
    @ResponseStatus(HttpStatus.CREATED)
    public PlayerResponse create(@Valid @RequestBody PlayerRequest request) {
        return playerService.create(request);
    }

    @PutMapping("/api/players/{id}")
    public PlayerResponse update(@PathVariable Long id, @Valid @RequestBody PlayerRequest request) {
        return playerService.update(id, request);
    }

    @DeleteMapping("/api/players/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        playerService.delete(id);
    }
}