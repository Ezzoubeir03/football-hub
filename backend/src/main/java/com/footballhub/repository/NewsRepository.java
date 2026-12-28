package com.footballhub.repository;

import com.footballhub.entity.NewsArticle;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface NewsRepository extends JpaRepository<NewsArticle, Long> {

    @Query("""
            select n from NewsArticle n
            where n.published = true
              and (:leagueId is null or n.leagueId = :leagueId)
              and (:teamId is null or n.teamId = :teamId)
            """)
    Page<NewsArticle> searchPublished(@Param("leagueId") Long leagueId,
                                      @Param("teamId") Long teamId,
                                      Pageable pageable);

    Optional<NewsArticle> findBySlugAndPublishedTrue(String slug);

    boolean existsBySlug(String slug);
}