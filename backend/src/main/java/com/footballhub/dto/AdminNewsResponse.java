package com.footballhub.dto;

import com.footballhub.entity.NewsArticle;
import java.time.Instant;

public record AdminNewsResponse(Long id, String title, String slug, String summary,
                                String content, String imageUrl, Long authorId,
                                Long leagueId, Long teamId, boolean published,
                                Instant publishedAt) {

    public static AdminNewsResponse from(NewsArticle n) {
        return new AdminNewsResponse(n.getId(), n.getTitle(), n.getSlug(), n.getSummary(),
                n.getContent(), n.getImageUrl(), n.getAuthorId(), n.getLeagueId(),
                n.getTeamId(), n.isPublished(), n.getPublishedAt());
    }
}