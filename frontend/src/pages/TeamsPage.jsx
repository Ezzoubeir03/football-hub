import { useCallback, useMemo, useState } from 'react'
import { fetchLeagueTeams, fetchLeagues, fetchTeams } from '../api/football'
import PageHeader from '../components/PageHeader'
import { Async } from '../components/Panel'
import TeamCard from '../components/TeamCard'
import { useFetch } from '../hooks/useFetch'
import { matches } from '../utils/search'

export default function TeamsPage() {
  const [query, setQuery] = useState('')
  const [leagueId, setLeagueId] = useState('')

  const leagues = useFetch(fetchLeagues)
  const teamsFetcher = useCallback(
    (signal) => (leagueId ? fetchLeagueTeams(leagueId, signal) : fetchTeams(signal)),
    [leagueId],
  )
  const teams = useFetch(teamsFetcher)

  const visible = useMemo(
    () => (teams.data ?? []).filter((t) => matches(query, t.name, t.country, t.stadium, t.tla)),
    [teams.data, query],
  )
  const state = { ...teams, data: teams.data ? visible : null }
  const filtering = query.trim() !== '' || leagueId !== ''

  return (
    <div className="page">
      <PageHeader title="Teams" subtitle="Clubs, their stadiums and where each record comes from." />

      <div className="filters">
        <input
          className="search"
          type="search"
          placeholder="Search by club, country or stadium"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search teams"
        />
        <select
          className="select"
          value={leagueId}
          onChange={(event) => setLeagueId(event.target.value)}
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
        state={state}
        emptyTitle={filtering ? 'No teams match your filters' : 'No teams yet'}
        emptyText={filtering ? 'Try a different search or league.' : 'Teams will appear here.'}
      >
        {(rows) => (
          <div className="grid">
            {rows.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        )}
      </Async>
    </div>
  )
}
