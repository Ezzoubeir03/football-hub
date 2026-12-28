package com.footballhub.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.time.Instant;

@Entity
@Table(name = "news_articles")
public class NewsArticle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String slug;

    @Column(length = 500)
    private String summary;

    @JdbcTypeCode(SqlTypes.LONGVARCHAR)
    @Column(nullable = false, columnDefinition = "mediumtext")
    private String content;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "author_id")
    private Long authorId;

    @Column(name = "league_id")
    private Long leagueId;

    @Column(name = "team_id")
    private Long teamId;

    @Column(nullable = false)
    private boolean published;

    @Column(name = "published_at")
    private Instant publishedAt;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    protected NewsArticle() {}

    public NewsArticle(String title, String slug, String summary, String content,
                       String imageUrl, Long authorId, Long leagueId, Long teamId) {
        this.title = title;
        this.slug = slug;
        this.summary = summary;
        this.content = content;
        this.imageUrl = imageUrl;
        this.authorId = authorId;
        this.leagueId = leagueId;
        this.teamId = teamId;
    }

    public void update(String title, String summary, String content, String imageUrl,
                       Long leagueId, Long teamId) {
        this.title = title;
        this.summary = summary;
        this.content = content;
        this.imageUrl = imageUrl;
        this.leagueId = leagueId;
        this.teamId = teamId;
    }

    public void changePublished(boolean newValue) {
        if (newValue && !this.published) {
            this.publishedAt = Instant.now();
        }
        if (!newValue) {
            this.publishedAt = null;
        }
        this.published = newValue;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getSlug() { return slug; }
    public String getSummary() { return summary; }
    public String getContent() { return content; }
    public String getImageUrl() { return imageUrl; }
    public Long getAuthorId() { return authorId; }
    public Long getLeagueId() { return leagueId; }
    public Long getTeamId() { return teamId; }
    public boolean isPublished() { return published; }
    public Instant getPublishedAt() { return publishedAt; }
}