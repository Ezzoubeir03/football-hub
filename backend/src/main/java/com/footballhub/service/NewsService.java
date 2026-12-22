package com.footballhub.service;

import com.footballhub.dto.NewsDetailResponse;
import com.footballhub.dto.NewsSummaryResponse;
import com.footballhub.dto.PageResponse;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.NewsRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class NewsService {

    private static final int MAX_PAGE_SIZE = 50;

    private final NewsRepository newsRepository;

    public NewsService(NewsRepository newsRepository) {
        this.newsRepository = newsRepository;
    }

    public PageResponse<NewsSummaryResponse> list(Long leagueId, Long teamId, int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        PageRequest request = PageRequest.of(safePage, safeSize,
                Sort.by(Sort.Direction.DESC, "publishedAt"));
        return PageResponse.from(
                newsRepository.searchPublished(leagueId, teamId, request)
                        .map(NewsSummaryResponse::from));
    }

    public NewsDetailResponse findBySlug(String slug) {
        return newsRepository.findBySlugAndPublishedTrue(slug)
                .map(NewsDetailResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Article not found: " + slug));
    }
}