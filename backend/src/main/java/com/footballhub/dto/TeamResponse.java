package com.footballhub.dto;

import com.footballhub.entity.Team;
import java.time.Instant;

public record TeamResponse(Long id, String name, String shortName, String tla,
                           String country, Short foundedYear, String stadium,
                           String logoUrl, String source, Instant lastSyncedAt) {

    public static TeamResponse from(Team t) {
        return new TeamResponse(t.getId(), t.getName(), t.getShortName(), t.getTla(),
                t.getCountry(), t.getFoundedYear(), t.getStadium(), t.getLogoUrl(),
                t.getSource(), t.getLastSyncedAt());
    }
}