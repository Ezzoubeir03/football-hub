package com.footballhub.controller;

import com.footballhub.dto.StandingResponse;
import com.footballhub.service.StandingsService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class StandingsController {

    private final StandingsService standingsService;

    public StandingsController(StandingsService standingsService) {
        this.standingsService = standingsService;
    }

    @GetMapping("/api/leagues/{leagueId}/standings")
    public List<StandingResponse> standings(@PathVariable Long leagueId,
                                            @RequestParam(required = false) String season) {
        return standingsService.forLeague(leagueId, season);
    }
}