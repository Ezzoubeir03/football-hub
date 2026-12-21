package com.footballhub.controller;

import com.footballhub.dto.LeagueResponse;
import com.footballhub.service.LeagueService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/leagues")
public class LeagueController {

    private final LeagueService leagueService;

    public LeagueController(LeagueService leagueService) {
        this.leagueService = leagueService;
    }

    @GetMapping
    public List<LeagueResponse> list() {
        return leagueService.findAll();
    }

    @GetMapping("/{id}")
    public LeagueResponse get(@PathVariable Long id) {
        return leagueService.findById(id);
    }
}