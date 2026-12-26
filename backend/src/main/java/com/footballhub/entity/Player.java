package com.footballhub.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "players")
public class Player {

    public static final String SOURCE_MANUAL = "MANUAL";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "team_id")
    private Long teamId;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(length = 40)
    private String position;

    @Column(length = 100)
    private String nationality;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(name = "shirt_number")
    private Short shirtNumber;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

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

    protected Player() {}

    public Player(Long teamId, String name, String position, String nationality,
                  LocalDate dateOfBirth, Short shirtNumber, String photoUrl) {
        update(teamId, name, position, nationality, dateOfBirth, shirtNumber, photoUrl);
        this.source = SOURCE_MANUAL;
    }

    public void update(Long teamId, String name, String position, String nationality,
                       LocalDate dateOfBirth, Short shirtNumber, String photoUrl) {
        this.teamId = teamId;
        this.name = name;
        this.position = position;
        this.nationality = nationality;
        this.dateOfBirth = dateOfBirth;
        this.shirtNumber = shirtNumber;
        this.photoUrl = photoUrl;
    }

    public Long getId() { return id; }
    public Long getTeamId() { return teamId; }
    public String getName() { return name; }
    public String getPosition() { return position; }
    public String getNationality() { return nationality; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public Short getShirtNumber() { return shirtNumber; }
    public String getPhotoUrl() { return photoUrl; }
    public String getSource() { return source; }
    public Instant getLastSyncedAt() { return lastSyncedAt; }
}