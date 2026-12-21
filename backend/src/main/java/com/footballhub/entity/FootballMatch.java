package com.footballhub.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "matches")
public class FootballMatch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "league_id")
    private League league;

    @Column(nullable = false, length = 9)
    private String season;

    private Short matchday;

    @Column(name = "kickoff_at", nullable = false)
    private Instant kickoffAt;

    @Column(nullable = false, length = 20)
    private String status;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "home_team_id")
    private Team homeTeam;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "away_team_id")
    private Team awayTeam;

    @Column(name = "home_score")
    private Short homeScore;

    @Column(name = "away_score")
    private Short awayScore;

    @Column(name = "external_id", length = 50)
    private String externalId;

    @Column(nullable = false, length = 10)
    private String source = "DEMO";

    @Column(name = "last_synced_at")
    private Instant lastSyncedAt;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    protected FootballMatch() {}

    public Long getId() { return id; }
    public League getLeague() { return league; }
    public String getSeason() { return season; }
    public Short getMatchday() { return matchday; }
    public Instant getKickoffAt() { return kickoffAt; }
    public String getStatus() { return status; }
    public Team getHomeTeam() { return homeTeam; }
    public Team getAwayTeam() { return awayTeam; }
    public Short getHomeScore() { return homeScore; }
    public Short getAwayScore() { return awayScore; }
    public String getSource() { return source; }
    public Instant getLastSyncedAt() { return lastSyncedAt; }
}