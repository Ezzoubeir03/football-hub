package com.footballhub.service;

import com.footballhub.dto.LeagueRequest;
import com.footballhub.dto.LeagueResponse;
import com.footballhub.entity.League;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.LeagueRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class LeagueService {

    private final LeagueRepository leagueRepository;

    public LeagueService(LeagueRepository leagueRepository) {
        this.leagueRepository = leagueRepository;
    }

    public List<LeagueResponse> findAll() {
        return leagueRepository.findAll().stream().map(LeagueResponse::from).toList();
    }

    public LeagueResponse findById(Long id) {
        return leagueRepository.findById(id)
                .map(LeagueResponse::from)
                .orElseThrow(() -> notFound(id));
    }

    @Transactional
    public LeagueResponse create(LeagueRequest request) {
        League league = new League(request.name().trim(), blankToNull(request.code()),
                blankToNull(request.country()), blankToNull(request.logoUrl()));
        return LeagueResponse.from(leagueRepository.save(league));
    }

    @Transactional
    public LeagueResponse update(Long id, LeagueRequest request) {
        League league = leagueRepository.findById(id).orElseThrow(() -> notFound(id));
        league.update(request.name().trim(), blankToNull(request.code()),
                blankToNull(request.country()), blankToNull(request.logoUrl()));
        return LeagueResponse.from(leagueRepository.saveAndFlush(league));
    }

    @Transactional
    public void delete(Long id) {
        if (!leagueRepository.existsById(id)) {
            throw notFound(id);
        }
        leagueRepository.deleteById(id);
    }

    private static ResourceNotFoundException notFound(Long id) {
        return new ResourceNotFoundException("League not found: " + id);
    }

    private static String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}