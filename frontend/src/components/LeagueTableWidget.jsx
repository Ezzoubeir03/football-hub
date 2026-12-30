import { useCallback } from 'react'
import { fetchStandings } from '../api/football'
import { useFetch } from '../hooks/useFetch'
import Crest from './Crest'
import SourceBadge from './SourceBadge'
import StandingsTable from './StandingsTable'
import { EmptyState, ErrorState, LoadingState } from './States'
import { Link } from 'react-router-dom'
import { footballApi } from '../api/football.js';
// then call footballApi.getStandings(...)

export default function LeagueTableWidget({ league }) {
  const fetcher = useCallback((signal) => footballApi.getStandings(league.id, signal), [league.id])
  const { data, loading, error, reload } = useFetch(fetcher)

  return (
    <section className="card">
      <div className="widget-head">
        <div className="widget-title">
          <Crest name={league.name} logoUrl={league.logoUrl} size={32} />
            <h3>
            <Link to={`/leagues/${league.id}`}>{league.name}</Link>
          </h3>
        </div>
        <SourceBadge source={league.source} />
      </div>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data &&
        (data.length === 0 ? (
          <EmptyState title="No table yet" text="No teams are registered for this league." />
        ) : (
          <StandingsTable rows={data} limit={5} />
        ))}
    </section>
  )
}