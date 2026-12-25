package com.footballhub.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "teams")
public class Team {

    public static final String SOURCE_MANUAL = "MANUAL";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "short_name", length = 60)
    private String shortName;

    @Column(length = 10)
    private String tla;

    @Column(length = 100)
    private String country;

    @Column(name = "founded_year")
    private Short foundedYear;

    @Column(length = 150)
    private String stadium;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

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

    protected Team() {}

    public Team(String name, String shortName, String tla, String country,
                Short foundedYear, String stadium, String logoUrl) {
        update(name, shortName, tla, country, foundedYear, stadium, logoUrl);
        this.source = SOURCE_MANUAL;
    }

    public void update(String name, String shortName, String tla, String country,
                       Short foundedYear, String stadium, String logoUrl) {
        this.name = name;
        this.shortName = shortName;
        this.tla = tla;
        this.country = country;
        this.foundedYear = foundedYear;
        this.stadium = stadium;
        this.logoUrl = logoUrl;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getShortName() { return shortName; }
    public String getTla() { return tla; }
    public String getCountry() { return country; }
    public Short getFoundedYear() { return foundedYear; }
    public String getStadium() { return stadium; }
    public String getLogoUrl() { return logoUrl; }
    public String getSource() { return source; }
    public Instant getLastSyncedAt() { return lastSyncedAt; }
}