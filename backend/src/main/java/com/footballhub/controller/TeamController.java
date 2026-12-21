package com.footballhub.controller;

import com.footballhub.dto.TeamResponse;
import com.footballhub.service.TeamService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class TeamController {

    private final TeamService teamService;

    public TeamController(TeamService teamService) {
        this.teamService = teamService;
    }

    @GetMapping("/api/teams")
    public List<TeamResponse> list() {
        return teamService.findAll();
    }

    @GetMapping("/api/teams/{id}")
    public TeamResponse get(@PathVariable Long id) {
        return teamService.findById(id);
    }

    @GetMapping("/api/leagues/{leagueId}/teams")
    public List<TeamResponse> listByLeague(@PathVariable Long leagueId) {
        return teamService.findByLeague(leagueId);
    }
}