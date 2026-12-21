package com.footballhub.service;

import com.footballhub.dto.LeagueResponse;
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
                .orElseThrow(() -> new ResourceNotFoundException("League not found: " + id));
    }
}