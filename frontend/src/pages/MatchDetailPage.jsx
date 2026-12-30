import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchMatch } from '../api/football'
import Crest from '../components/Crest'
import InfoGrid from '../components/InfoGrid'
import { statusLabel } from '../components/MatchCard'
import SourceBadge from '../components/SourceBadge'
import { ErrorState, LoadingState } from '../components/States'
import { useFetch } from '../hooks/useFetch'
import { formatDateTime } from '../utils/format'

const LIVE = ['IN_PLAY', 'PAUSED']

export default function MatchDetailPage() {
  const { id } = useParams()
  const fetcher = useCallback((signal) => fetchMatch(id, signal), [id])
  const { data: m, loading, error, reload } = useFetch(fetcher)

  return (
    <div className="page">
      <Link className="back-link" to="/matches">
        ← Match Center
      </Link>

      {loading && <LoadingState label="Loading match…" />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {m && (
        <>
          <section className="card scoreboard">
            <div className="sb-top">
              <Link className="inline-link" to={`/leagues/${m.leagueId}`}>
                {m.leagueName}
              </Link>
              {m.matchday ? <span>· Matchday {m.matchday}</span> : null}
              <SourceBadge source={m.source} />
            </div>

            <div className="sb-body">
              <Link className="sb-team" to={`/teams/${m.homeTeamId}`}>
                <Crest name={m.homeTeamName} size={72} />
                <span>{m.homeTeamName}</span>
              </Link>
              <div className="sb-score">
                {m.homeScore != null && m.awayScore != null ? (
                  <>
                    <strong>{m.homeScore}</strong>
                    <span>–</span>
                    <strong>{m.awayScore}</strong>
                  </>
                ) : (
                  <span>VS</span>
                )}
              </div>
              <Link className="sb-team" to={`/teams/${m.awayTeamId}`}>
                <Crest name={m.awayTeamName} size={72} />
                <span>{m.awayTeamName}</span>
              </Link>
            </div>

            <div className="sb-foot">
              <span className={`chip ${LIVE.includes(m.status) ? 'chip-live' : 'chip-muted'}`}>
                {statusLabel(m.status)}
              </span>
              <span>{formatDateTime(m.kickoffAt)}</span>
            </div>
          </section>

          <section className="section" style={{ marginTop: 28 }}>
            <div className="section-head">
              <h2>Match information</h2>
            </div>
            <InfoGrid
              items={[
                { label: 'Competition', value: m.leagueName },
                { label: 'Season', value: m.season },
                { label: 'Matchday', value: m.matchday },
                { label: 'Kick-off', value: formatDateTime(m.kickoffAt) },
                { label: 'Status', value: statusLabel(m.status) },
              ]}
            />
          </section>
        </>
      )}
    </div>
  )
}
