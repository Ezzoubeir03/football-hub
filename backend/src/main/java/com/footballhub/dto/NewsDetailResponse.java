package com.footballhub.dto;

import com.footballhub.entity.NewsArticle;
import java.time.Instant;

public record NewsDetailResponse(Long id, String title, String slug, String summary,
                                 String content, String imageUrl, Long leagueId,
                                 Long teamId, Instant publishedAt) {

    public static NewsDetailResponse from(NewsArticle n) {
        return new NewsDetailResponse(n.getId(), n.getTitle(), n.getSlug(), n.getSummary(),
                n.getContent(), n.getImageUrl(), n.getLeagueId(), n.getTeamId(),
                n.getPublishedAt());
    }
}