package com.footballhub.dto;

import com.footballhub.entity.Player;
import java.time.Instant;
import java.time.LocalDate;

public record PlayerResponse(Long id, Long teamId, String name, String position,
                             String nationality, LocalDate dateOfBirth, Short shirtNumber,
                             String photoUrl, String source, Instant lastSyncedAt) {

    public static PlayerResponse from(Player p) {
        return new PlayerResponse(p.getId(), p.getTeamId(), p.getName(), p.getPosition(),
                p.getNationality(), p.getDateOfBirth(), p.getShirtNumber(),
                p.getPhotoUrl(), p.getSource(), p.getLastSyncedAt());
    }
}