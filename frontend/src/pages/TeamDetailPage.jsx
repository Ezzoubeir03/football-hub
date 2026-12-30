import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchTeam, fetchTeamMatches, fetchTeamPlayers } from '../api/football'
import Crest from '../components/Crest'
import DataSection from '../components/DataSection'
import InfoGrid from '../components/InfoGrid'
import MatchSections from '../components/MatchSections'
import PlayerCard from '../components/PlayerCard'
import SourceBadge from '../components/SourceBadge'
import { ErrorState, LoadingState } from '../components/States'
import { useFetch } from '../hooks/useFetch'

export default function TeamDetailPage() {
  const { id } = useParams()
  const teamFetcher = useCallback((signal) => fetchTeam(id, signal), [id])
  const playersFetcher = useCallback((signal) => fetchTeamPlayers(id, signal), [id])
  const matchesFetcher = useCallback((signal) => fetchTeamMatches(id, signal), [id])

  const team = useFetch(teamFetcher)
  const players = useFetch(playersFetcher)
  const matches = useFetch(matchesFetcher)

  return (
    <div className="page">
      <Link className="back-link" to="/teams">
        ← All teams
      </Link>

      {team.loading && <LoadingState label="Loading team…" />}
      {team.error && <ErrorState message={team.error} onRetry={team.reload} />}

      {team.data && (
        <>
          <div className="detail-head">
            <Crest name={team.data.name} logoUrl={team.data.logoUrl} size={80} />
            <div>
              <h1>{team.data.name}</h1>
              <p>{[team.data.stadium, team.data.country].filter(Boolean).join(' · ') || 'Details not set'}</p>
              <SourceBadge source={team.data.source} />
            </div>
          </div>

          <section className="section">
            <div className="section-head">
              <h2>Club profile</h2>
            </div>
            <InfoGrid
              items={[
                { label: 'Full name', value: team.data.name },
                { label: 'Short name', value: team.data.shortName },
                { label: 'Code', value: team.data.tla },
                { label: 'Country', value: team.data.country },
                { label: 'Founded', value: team.data.foundedYear },
                { label: 'Stadium', value: team.data.stadium },
              ]}
            />
          </section>

          <DataSection
            title="Squad"
            state={players}
            emptyTitle="No players listed"
            emptyText="This team has no players in the database yet."
          >
            {(rows) => (
              <div className="grid-3">
                {rows.map((player) => (
                  <PlayerCard key={player.id} player={player} />
                ))}
              </div>
            )}
          </DataSection>

          <MatchSections matches={matches} />
        </>
      )}
    </div>
  )
}
