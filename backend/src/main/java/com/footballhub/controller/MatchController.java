package com.footballhub.controller;

import com.footballhub.dto.MatchResponse;
import com.footballhub.service.MatchService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class MatchController {

    private final MatchService matchService;

    public MatchController(MatchService matchService) {
        this.matchService = matchService;
    }

    @GetMapping("/api/matches")
    public List<MatchResponse> list(@RequestParam(required = false) Long leagueId,
                                    @RequestParam(required = false) String status) {
        return matchService.search(leagueId, status);
    }

    @GetMapping("/api/matches/{id}")
    public MatchResponse get(@PathVariable Long id) {
        return matchService.findById(id);
    }

    @GetMapping("/api/teams/{teamId}/matches")
    public List<MatchResponse> listByTeam(@PathVariable Long teamId) {
        return matchService.findByTeam(teamId);
    }
}