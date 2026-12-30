import { CalendarDays } from 'lucide-react'
import { Newspaper } from 'lucide-react'
import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchArticle, fetchLeagues } from '../api/football'
import { ErrorState, LoadingState } from '../components/States'
import { useFetch } from '../hooks/useFetch'
import { formatDate } from '../utils/format'

export default function NewsArticlePage() {
  const { slug } = useParams()
  const fetcher = useCallback((signal) => fetchArticle(slug, signal), [slug])
  const article = useFetch(fetcher)
  const leagues = useFetch(fetchLeagues)

  const a = article.data
  const league = a && leagues.data?.find((l) => l.id === a.leagueId)
  // Plain text only: paragraphs are split on blank lines and never rendered as HTML.
  const paragraphs = a ? a.content.split(/\n{2,}/).filter((p) => p.trim()) : []

  return (
    <div className="page">
      <Link className="back-link" to="/news">
        ← All news
      </Link>

      {article.loading && <LoadingState label="Loading article…" />}
      {article.error && <ErrorState message={article.error} onRetry={article.reload} />}

      {a && (
        <article className="article">
          <div className="news-meta">
            <CalendarDays size={15} />
            {formatDate(a.publishedAt)}
            {league && (
              <Link className="chip chip-league" to={`/leagues/${league.id}`}>
                {league.name}
              </Link>
            )}
          </div>
          <h1>{a.title}</h1>
          {a.summary && <p className="article-lead">{a.summary}</p>}
          <div className="article-hero">
            {a.imageUrl ? <img src={a.imageUrl} alt="" /> : <Newspaper size={56} />}
          </div>
          <div className="article-body">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </article>
      )}
    </div>
  )
}
