package com.footballhub.service;

import com.footballhub.dto.AdminNewsResponse;
import com.footballhub.dto.NewsDetailResponse;
import com.footballhub.dto.NewsRequest;
import com.footballhub.dto.NewsSummaryResponse;
import com.footballhub.dto.PageResponse;
import com.footballhub.entity.NewsArticle;
import com.footballhub.exception.BadRequestException;
import com.footballhub.exception.ResourceNotFoundException;
import com.footballhub.repository.LeagueRepository;
import com.footballhub.repository.NewsRepository;
import com.footballhub.repository.TeamRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.text.Normalizer;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class NewsService {

    private static final int MAX_PAGE_SIZE = 50;

    private final NewsRepository newsRepository;
    private final LeagueRepository leagueRepository;
    private final TeamRepository teamRepository;

    public NewsService(NewsRepository newsRepository, LeagueRepository leagueRepository,
                       TeamRepository teamRepository) {
        this.newsRepository = newsRepository;
        this.leagueRepository = leagueRepository;
        this.teamRepository = teamRepository;
    }

    // ----- public (published only) -----

    public PageResponse<NewsSummaryResponse> list(Long leagueId, Long teamId, int page, int size) {
        PageRequest request = PageRequest.of(safePage(page), safeSize(size),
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

    // ----- admin -----

    public PageResponse<AdminNewsResponse> adminList(int page, int size) {
        PageRequest request = PageRequest.of(safePage(page), safeSize(size),
                Sort.by(Sort.Direction.DESC, "id"));
        return PageResponse.from(newsRepository.findAll(request).map(AdminNewsResponse::from));
    }

    public AdminNewsResponse adminGet(Long id) {
        return newsRepository.findById(id)
                .map(AdminNewsResponse::from)
                .orElseThrow(() -> notFound(id));
    }

    @Transactional
    public AdminNewsResponse create(NewsRequest r, Long authorId) {
        requireLeagueIfGiven(r.leagueId());
        requireTeamIfGiven(r.teamId());
        NewsArticle article = new NewsArticle(r.title().trim(), uniqueSlug(r.title()),
                blankToNull(r.summary()), r.content().trim(), blankToNull(r.imageUrl()),
                authorId, r.leagueId(), r.teamId());
        article.changePublished(r.published());
        return AdminNewsResponse.from(newsRepository.save(article));
    }

    @Transactional
    public AdminNewsResponse update(Long id, NewsRequest r) {
        NewsArticle article = newsRepository.findById(id).orElseThrow(() -> notFound(id));
        requireLeagueIfGiven(r.leagueId());
        requireTeamIfGiven(r.teamId());
        article.update(r.title().trim(), blankToNull(r.summary()), r.content().trim(),
                blankToNull(r.imageUrl()), r.leagueId(), r.teamId());
        article.changePublished(r.published());
        return AdminNewsResponse.from(newsRepository.saveAndFlush(article));
    }

    @Transactional
    public void delete(Long id) {
        if (!newsRepository.existsById(id)) {
            throw notFound(id);
        }
        newsRepository.deleteById(id);
    }

    // ----- helpers -----

    private void requireLeagueIfGiven(Long leagueId) {
        if (leagueId != null && !leagueRepository.existsById(leagueId)) {
            throw new BadRequestException("League not found: " + leagueId);
        }
    }

    private void requireTeamIfGiven(Long teamId) {
        if (teamId != null && !teamRepository.existsById(teamId)) {
            throw new BadRequestException("Team not found: " + teamId);
        }
    }

    private String uniqueSlug(String title) {
        String base = slugify(title);
        String slug = base;
        int counter = 2;
        while (newsRepository.existsBySlug(slug)) {
            slug = base + "-" + counter++;
        }
        return slug;
    }

    private static String slugify(String title) {
        String s = Normalizer.normalize(title, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
        if (s.length() > 200) {
            s = s.substring(0, 200).replaceAll("-+$", "");
        }
        return s.isEmpty() ? "article" : s;
    }

    private static int safePage(int page) {
        return Math.max(page, 0);
    }

    private static int safeSize(int size) {
        return Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
    }

    private static ResourceNotFoundException notFound(Long id) {
        return new ResourceNotFoundException("Article not found: " + id);
    }

    private static String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}