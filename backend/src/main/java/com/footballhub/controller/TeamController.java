package com.footballhub.controller;

import com.footballhub.dto.TeamRequest;
import com.footballhub.dto.TeamResponse;
import com.footballhub.service.TeamService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Pattern;
import org.springframework.http.HttpStatus;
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

    @PostMapping("/api/teams")
    @ResponseStatus(HttpStatus.CREATED)
    public TeamResponse create(@Valid @RequestBody TeamRequest request) {
        return teamService.create(request);
    }

    @PutMapping("/api/teams/{id}")
    public TeamResponse update(@PathVariable Long id, @Valid @RequestBody TeamRequest request) {
        return teamService.update(id, request);
    }

    @DeleteMapping("/api/teams/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        teamService.delete(id);
    }

    @PutMapping("/api/leagues/{leagueId}/teams/{teamId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void addToLeague(@PathVariable Long leagueId, @PathVariable Long teamId,
                            @RequestParam @Pattern(regexp = "^\\d{4}/\\d{2}$",
                                    message = "Season must look like 2026/27") String season) {
        teamService.addToLeague(leagueId, teamId, season);
    }

    @DeleteMapping("/api/leagues/{leagueId}/teams/{teamId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeFromLeague(@PathVariable Long leagueId, @PathVariable Long teamId,
                                 @RequestParam @Pattern(regexp = "^\\d{4}/\\d{2}$",
                                         message = "Season must look like 2026/27") String season) {
        teamService.removeFromLeague(leagueId, teamId, season);
    }
}