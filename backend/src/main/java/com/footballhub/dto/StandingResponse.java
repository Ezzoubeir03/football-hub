package com.footballhub.dto;

public record StandingResponse(int position, Long teamId, String teamName,
                               int played, int won, int draw, int lost,
                               int goalsFor, int goalsAgainst, int goalDifference,
                               int points) {
}