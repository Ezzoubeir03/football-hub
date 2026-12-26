package com.footballhub.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record PlayerRequest(
        Long teamId,

        @NotBlank(message = "Name is required")
        @Size(max = 150, message = "Name must be at most 150 characters")
        String name,

        @Size(max = 40, message = "Position must be at most 40 characters")
        String position,

        @Size(max = 100, message = "Nationality must be at most 100 characters")
        String nationality,

        @Past(message = "Date of birth must be in the past")
        LocalDate dateOfBirth,

        @Min(value = 1, message = "Shirt number must be between 1 and 99")
        @Max(value = 99, message = "Shirt number must be between 1 and 99")
        Short shirtNumber,

        @Size(max = 500, message = "Photo URL must be at most 500 characters")
        @Pattern(regexp = "^(https?://\\S*)?$",
                 message = "Photo URL must start with http:// or https://")
        String photoUrl) {
}