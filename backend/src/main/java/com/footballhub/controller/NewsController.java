package com.footballhub.controller;

import com.footballhub.dto.AdminNewsResponse;
import com.footballhub.dto.NewsDetailResponse;
import com.footballhub.dto.NewsRequest;
import com.footballhub.dto.NewsSummaryResponse;
import com.footballhub.dto.PageResponse;
import com.footballhub.service.NewsService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/news")
public class NewsController {

    private final NewsService newsService;

    public NewsController(NewsService newsService) {
        this.newsService = newsService;
    }

    @GetMapping
    public PageResponse<NewsSummaryResponse> list(
            @RequestParam(required = false) Long leagueId,
            @RequestParam(required = false) Long teamId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return newsService.list(leagueId, teamId, page, size);
    }

    @GetMapping("/{slug}")
    public NewsDetailResponse get(@PathVariable String slug) {
        return newsService.findBySlug(slug);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminNewsResponse create(@Valid @RequestBody NewsRequest request,
                                    @AuthenticationPrincipal Jwt jwt) {
        return newsService.create(request, Long.valueOf(jwt.getSubject()));
    }

    @PutMapping("/{id}")
    public AdminNewsResponse update(@PathVariable Long id, @Valid @RequestBody NewsRequest request) {
        return newsService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        newsService.delete(id);
    }
}