package com.footballhub.dto;

import com.footballhub.entity.League;
import java.time.Instant;

public record LeagueResponse(Long id, String name, String code, String country,
                             String logoUrl, String source, Instant lastSyncedAt) {

    public static LeagueResponse from(League l) {
        return new LeagueResponse(l.getId(), l.getName(), l.getCode(), l.getCountry(),
                l.getLogoUrl(), l.getSource(), l.getLastSyncedAt());
    }
}