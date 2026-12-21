package com.footballhub.controller;

import com.footballhub.dto.PlayerResponse;
import com.footballhub.service.PlayerService;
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
}