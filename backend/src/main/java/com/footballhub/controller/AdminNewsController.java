package com.footballhub.controller;

import com.footballhub.dto.AdminNewsResponse;
import com.footballhub.dto.PageResponse;
import com.footballhub.service.NewsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/news")
public class AdminNewsController {

    private final NewsService newsService;

    public AdminNewsController(NewsService newsService) {
        this.newsService = newsService;
    }

    @GetMapping
    public PageResponse<AdminNewsResponse> list(@RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "10") int size) {
        return newsService.adminList(page, size);
    }

    @GetMapping("/{id}")
    public AdminNewsResponse get(@PathVariable Long id) {
        return newsService.adminGet(id);
    }
}