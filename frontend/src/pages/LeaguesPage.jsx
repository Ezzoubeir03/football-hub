import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchLeagues } from '../api/football'
import Crest from '../components/Crest'
import SourceBadge from '../components/SourceBadge'
import { EmptyState, ErrorState, LoadingState } from '../components/States'
import { useFetch } from '../hooks/useFetch'

export default function LeaguesPage() {
  const { data, loading, error, reload } = useFetch(fetchLeagues)
  const [query, setQuery] = useState('')

  const leagues = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (data ?? []).filter(
      (league) =>
        !q ||
        league.name.toLowerCase().includes(q) ||
        (league.country ?? '').toLowerCase().includes(q),
    )
  }, [data, query])

  return (
    <div className="page">
      <div className="page-header">
        <h1>Leagues</h1>
        <p>Browse competitions and see where each record comes from.</p>
      </div>

      {loading && <LoadingState label="Loading leagues…" />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {data && (
        <>
          <input
            className="search"
            type="search"
            placeholder="Search by name or country"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search leagues"
          />

          {leagues.length === 0 ? (
            <EmptyState
              title="No leagues found"
              text={query ? 'Try a different search.' : 'There are no leagues yet.'}
            />
          ) : (
            <div className="grid">
              {leagues.map((league) => (
                <Link key={league.id} to={`/leagues/${league.id}`} className="card league-card">
                  <Crest name={league.name} logoUrl={league.logoUrl} />
                  <div>
                    <h3>{league.name}</h3>
                    <p className="meta">{league.country ?? 'Country not set'}</p>
                    <SourceBadge source={league.source} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
