package com.footballhub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record NewsRequest(
        @NotBlank(message = "Title is required")
        @Size(max = 255, message = "Title must be at most 255 characters")
        String title,

        @Size(max = 500, message = "Summary must be at most 500 characters")
        String summary,

        @NotBlank(message = "Content is required")
        @Size(max = 50000, message = "Content must be at most 50000 characters")
        String content,

        @Size(max = 500, message = "Image URL must be at most 500 characters")
        @Pattern(regexp = "^(https?://\\S*)?$",
                 message = "Image URL must start with http:// or https://")
        String imageUrl,

        Long leagueId,

        Long teamId,

        boolean published) {
}