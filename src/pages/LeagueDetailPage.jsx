import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  fetchLeague,
  fetchLeagueMatches,
  fetchLeagueTeams,
  fetchStandings,
} from '../api/football'
import Crest from '../components/Crest'
import DataSection from '../components/DataSection'
import MatchCard from '../components/MatchCard'
import SourceBadge from '../components/SourceBadge'
import StandingsTable from '../components/StandingsTable'
import { ErrorState, LoadingState } from '../components/States'
import TeamCard from '../components/TeamCard'
import { useFetch } from '../hooks/useFetch'

export default function LeagueDetailPage() {
  const { id } = useParams()

  const leagueFetcher = useCallback((signal) => fetchLeague(id, signal), [id])
  const standingsFetcher = useCallback((signal) => fetchStandings(id, signal), [id])
  const teamsFetcher = useCallback((signal) => fetchLeagueTeams(id, signal), [id])
  const matchesFetcher = useCallback((signal) => fetchLeagueMatches(id, signal), [id])

  const league = useFetch(leagueFetcher)
  const standings = useFetch(standingsFetcher)
  const teams = useFetch(teamsFetcher)
  const matches = useFetch(matchesFetcher)

  // One request for all matches, split into two sections.
  const subset = (predicate) => ({
    ...matches,
    data: matches.data ? matches.data.filter(predicate) : null,
  })
  const results = subset((match) => match.status === 'FINISHED')
  const upcoming = subset((match) => match.status !== 'FINISHED' && match.status !== 'CANCELLED')

  return (
    <div className="page">
      <Link className="back-link" to="/leagues">
        ← All leagues
      </Link>

      {league.loading && <LoadingState label="Loading league…" />}
      {league.error && <ErrorState message={league.error} onRetry={league.reload} />}

      {league.data && (
        <>
          <div className="detail-head">
            <Crest name={league.data.name} logoUrl={league.data.logoUrl} size={72} />
            <div>
              <h1>{league.data.name}</h1>
              <p>{league.data.country ?? 'Country not set'}</p>
              <SourceBadge source={league.data.source} />
            </div>
          </div>

          <DataSection
            title="Standings"
            state={standings}
            emptyTitle="No table yet"
            emptyText="No teams are registered for this league."
          >
            {(rows) => (
              <div className="card">
                <StandingsTable rows={rows} full />
              </div>
            )}
          </DataSection>

          <DataSection
            title="Teams"
            state={teams}
            emptyTitle="No teams yet"
            emptyText="No teams are registered for this league."
          >
            {(data) => (
              <div className="grid-3">
                {data.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>
            )}
          </DataSection>

          <DataSection
            title="Upcoming fixtures"
            state={upcoming}
            emptyTitle="No upcoming fixtures"
            emptyText="Scheduled matches will appear here."
          >
            {(data) => (
              <div className="grid-2">
                {data.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            )}
          </DataSection>

          <DataSection
            title="Results"
            state={results}
            emptyTitle="No results yet"
            emptyText="Finished matches will appear here."
          >
            {(data) => (
              <div className="grid-2">
                {data
                  .slice()
                  .reverse()
                  .map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
              </div>
            )}
          </DataSection>
        </>
      )}
    </div>
  )
}
