package com.footballhub.controller;

import com.footballhub.dto.NewsDetailResponse;
import com.footballhub.dto.NewsSummaryResponse;
import com.footballhub.dto.PageResponse;
import com.footballhub.service.NewsService;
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
}