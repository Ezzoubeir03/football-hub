import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchLeagues, fetchNewsPage } from '../api/football'
import NewsCard from '../components/NewsCard'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import { Async } from '../components/Panel'
import { useFetch } from '../hooks/useFetch'

const PAGE_SIZE = 9

export default function NewsPage() {
  const [params, setParams] = useSearchParams()
  const page = Math.max(Number(params.get('page')) || 0, 0)
  const leagueId = params.get('league') ?? ''

  const leagues = useFetch(fetchLeagues)
  const fetcher = useCallback(
    (signal) => fetchNewsPage({ page, size: PAGE_SIZE, leagueId }, signal),
    [page, leagueId],
  )
  const news = useFetch(fetcher)

  const update = (next) => {
    const merged = { page: String(page), league: leagueId, ...next }
    const clean = {}
    if (merged.league) clean.league = merged.league
    if (Number(merged.page) > 0) clean.page = merged.page
    setParams(clean)
  }

  return (
    <div className="page">
      <PageHeader title="News" subtitle="The latest football stories." />

      <div className="filters">
        <select
          className="select"
          value={leagueId}
          onChange={(event) => update({ league: event.target.value, page: '0' })}
          aria-label="Filter by league"
        >
          <option value="">All leagues</option>
          {(leagues.data ?? []).map((league) => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>
      </div>

      <Async
        state={{ ...news, data: news.data ? news.data.content : null }}
        emptyTitle={leagueId ? 'No articles for this league' : 'No news yet'}
        emptyText={leagueId ? 'Try another league.' : 'Published articles will appear here.'}
      >
        {(articles) => (
          <>
            <div className="grid-3">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
            <Pagination
              page={news.data.page}
              totalPages={news.data.totalPages}
              onChange={(next) => update({ page: String(next) })}
            />
          </>
        )}
      </Async>
    </div>
  )
}
