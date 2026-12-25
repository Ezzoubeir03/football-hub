package com.footballhub.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "leagues")
public class League {

    public static final String SOURCE_MANUAL = "MANUAL";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(length = 20)
    private String code;

    @Column(length = 100)
    private String country;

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

    protected League() {}

    public League(String name, String code, String country, String logoUrl) {
        this.name = name;
        this.code = code;
        this.country = country;
        this.logoUrl = logoUrl;
        this.source = SOURCE_MANUAL;
    }

    public void update(String name, String code, String country, String logoUrl) {
        this.name = name;
        this.code = code;
        this.country = country;
        this.logoUrl = logoUrl;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCode() { return code; }
    public String getCountry() { return country; }
    public String getLogoUrl() { return logoUrl; }
    public String getSource() { return source; }
    public Instant getLastSyncedAt() { return lastSyncedAt; }
}