package com.footballhub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record LeagueRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 150, message = "Name must be at most 150 characters")
        String name,

        @Size(max = 20, message = "Code must be at most 20 characters")
        String code,

        @Size(max = 100, message = "Country must be at most 100 characters")
        String country,

        @Size(max = 500, message = "Logo URL must be at most 500 characters")
        @Pattern(regexp = "^(https?://\\S*)?$",
                 message = "Logo URL must start with http:// or https://")
        String logoUrl) {
}