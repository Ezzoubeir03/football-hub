import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchPlayer, fetchTeam, fetchTeamPlayers } from '../api/football'
import Crest from '../components/Crest'
import DataSection from '../components/DataSection'
import InfoGrid from '../components/InfoGrid'
import PlayerCard from '../components/PlayerCard'
import SourceBadge from '../components/SourceBadge'
import { ErrorState, LoadingState } from '../components/States'
import { useFetch } from '../hooks/useFetch'
import { ageFrom, formatDateOnly } from '../utils/format'

export default function PlayerDetailPage() {
  const { id } = useParams()
  const playerFetcher = useCallback((signal) => fetchPlayer(id, signal), [id])
  const player = useFetch(playerFetcher)

  const teamId = player.data?.teamId ?? null
  const teamFetcher = useCallback(
    (signal) => (teamId ? fetchTeam(teamId, signal) : Promise.resolve(null)),
    [teamId],
  )
  const matesFetcher = useCallback(
    (signal) => (teamId ? fetchTeamPlayers(teamId, signal) : Promise.resolve([])),
    [teamId],
  )
  const team = useFetch(teamFetcher)
  const mates = useFetch(matesFetcher)

  const p = player.data
  const teammates = { ...mates, data: mates.data ? mates.data.filter((m) => m.id !== p?.id) : null }

  return (
    <div className="page">
      <Link className="back-link" to="/players">
        ← All players
      </Link>

      {player.loading && <LoadingState label="Loading player…" />}
      {player.error && <ErrorState message={player.error} onRetry={player.reload} />}

      {p && (
        <>
          <div className="detail-head">
            <Crest name={p.name} logoUrl={p.photoUrl} size={88} />
            <div>
              <h1>{p.name}</h1>
              <p>
                {[p.position, p.shirtNumber != null ? `#${p.shirtNumber}` : null].filter(Boolean).join(' · ') ||
                  'Details not set'}
              </p>
              <SourceBadge source={p.source} />
            </div>
          </div>

          <section className="section">
            <div className="section-head">
              <h2>Player profile</h2>
            </div>
            <InfoGrid
              items={[
                {
                  label: 'Team',
                  value: team.data ? (
                    <Link className="inline-link" to={`/teams/${team.data.id}`}>
                      {team.data.name}
                    </Link>
                  ) : teamId ? (
                    '…'
                  ) : (
                    'Free agent'
                  ),
                },
                { label: 'Position', value: p.position },
                { label: 'Shirt number', value: p.shirtNumber },
                { label: 'Nationality', value: p.nationality },
                { label: 'Date of birth', value: p.dateOfBirth ? formatDateOnly(p.dateOfBirth) : null },
                { label: 'Age', value: p.dateOfBirth ? ageFrom(p.dateOfBirth) : null },
              ]}
            />
          </section>

          {teamId && (
            <DataSection
              title="Teammates"
              state={teammates}
              emptyTitle="No teammates listed"
              emptyText="No other players are registered for this team."
            >
              {(rows) => (
                <div className="grid-3">
                  {rows.map((mate) => (
                    <PlayerCard key={mate.id} player={mate} />
                  ))}
                </div>
              )}
            </DataSection>
          )}
        </>
      )}
    </div>
  )
}
