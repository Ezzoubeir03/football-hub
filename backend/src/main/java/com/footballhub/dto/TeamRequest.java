package com.footballhub.dto;

import jakarta.validation.constraints.*;

public record TeamRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 150, message = "Name must be at most 150 characters")
        String name,

        @Size(max = 60, message = "Short name must be at most 60 characters")
        String shortName,

        @Size(max = 10, message = "TLA must be at most 10 characters")
        String tla,

        @Size(max = 100, message = "Country must be at most 100 characters")
        String country,

        @Min(value = 1800, message = "Founded year must be between 1800 and 2100")
        @Max(value = 2100, message = "Founded year must be between 1800 and 2100")
        Short foundedYear,

        @Size(max = 150, message = "Stadium must be at most 150 characters")
        String stadium,

        @Size(max = 500, message = "Logo URL must be at most 500 characters")
        @Pattern(regexp = "^(https?://\\S*)?$",
                 message = "Logo URL must start with http:// or https://")
        String logoUrl) {
}