package com.footballhub.dto;

import jakarta.validation.constraints.*;
import java.time.Instant;

public record MatchRequest(
        @NotNull(message = "League is required")
        Long leagueId,

        @NotBlank(message = "Season is required")
        @Pattern(regexp = "^\\d{4}/\\d{2}$", message = "Season must look like 2026/27")
        String season,

        @Min(value = 1, message = "Matchday must be between 1 and 99")
        @Max(value = 99, message = "Matchday must be between 1 and 99")
        Short matchday,

        @NotNull(message = "Kickoff time is required")
        Instant kickoffAt,

        @NotBlank(message = "Status is required")
        @Pattern(regexp = "^(SCHEDULED|TIMED|IN_PLAY|PAUSED|FINISHED|POSTPONED|SUSPENDED|CANCELLED)$",
                 message = "Status must be one of SCHEDULED, TIMED, IN_PLAY, PAUSED, FINISHED, POSTPONED, SUSPENDED, CANCELLED")
        String status,

        @NotNull(message = "Home team is required")
        Long homeTeamId,

        @NotNull(message = "Away team is required")
        Long awayTeamId,

        @Min(value = 0, message = "Score must be between 0 and 99")
        @Max(value = 99, message = "Score must be between 0 and 99")
        Short homeScore,

        @Min(value = 0, message = "Score must be between 0 and 99")
        @Max(value = 99, message = "Score must be between 0 and 99")
        Short awayScore) {
}