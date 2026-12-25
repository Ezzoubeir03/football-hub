package com.footballhub.controller;

import com.footballhub.dto.LeagueRequest;
import com.footballhub.dto.LeagueResponse;
import com.footballhub.service.LeagueService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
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

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LeagueResponse create(@Valid @RequestBody LeagueRequest request) {
        return leagueService.create(request);
    }

    @PutMapping("/{id}")
    public LeagueResponse update(@PathVariable Long id, @Valid @RequestBody LeagueRequest request) {
        return leagueService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        leagueService.delete(id);
    }
}