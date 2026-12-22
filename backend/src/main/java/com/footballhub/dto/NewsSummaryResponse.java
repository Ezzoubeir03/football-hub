package com.footballhub.dto;

import com.footballhub.entity.NewsArticle;
import java.time.Instant;

public record NewsSummaryResponse(Long id, String title, String slug, String summary,
                                  String imageUrl, Long leagueId, Long teamId,
                                  Instant publishedAt) {

    public static NewsSummaryResponse from(NewsArticle n) {
        return new NewsSummaryResponse(n.getId(), n.getTitle(), n.getSlug(), n.getSummary(),
                n.getImageUrl(), n.getLeagueId(), n.getTeamId(), n.getPublishedAt());
    }
}