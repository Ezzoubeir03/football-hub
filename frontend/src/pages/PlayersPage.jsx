import { useMemo, useState } from 'react'
import { fetchPlayers, fetchTeams } from '../api/football'
import PageHeader from '../components/PageHeader'
import { Async } from '../components/Panel'
import PlayerCard from '../components/PlayerCard'
import { useFetch } from '../hooks/useFetch'
import { matches } from '../utils/search'

export default function PlayersPage() {
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState('')
  const [teamId, setTeamId] = useState('')

  const players = useFetch(fetchPlayers)
  const teams = useFetch(fetchTeams)

  const teamName = (id) => teams.data?.find((team) => team.id === id)?.name
  const positions = useMemo(
    () => [...new Set((players.data ?? []).map((p) => p.position).filter(Boolean))].sort(),
    [players.data],
  )

  const visible = useMemo(
    () =>
      (players.data ?? []).filter(
        (p) =>
          (!position || p.position === position) &&
          (!teamId || String(p.teamId) === teamId) &&
          matches(query, p.name, p.nationality),
      ),
    [players.data, query, position, teamId],
  )
  const state = { ...players, data: players.data ? visible : null }
  const filtering = query.trim() !== '' || position !== '' || teamId !== ''

  return (
    <div className="page">
      <PageHeader title="Players" subtitle="Browse player profiles by name, position or team." />

      <div className="filters">
        <input
          className="search"
          type="search"
          placeholder="Search by name or nationality"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search players"
        />
        <select
          className="select"
          value={position}
          onChange={(event) => setPosition(event.target.value)}
          aria-label="Filter by position"
        >
          <option value="">All positions</option>
          {positions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={teamId}
          onChange={(event) => setTeamId(event.target.value)}
          aria-label="Filter by team"
        >
          <option value="">All teams</option>
          {(teams.data ?? []).map((team) => (
            <option key={team.id} value={team.id}>
              {team.name}
            </option>
          ))}
        </select>
      </div>

      <Async
        state={state}
        emptyTitle={filtering ? 'No players match your filters' : 'No players yet'}
        emptyText={filtering ? 'Try a different search or filter.' : 'Players will appear here.'}
      >
        {(rows) => (
          <div className="grid">
            {rows.map((player) => (
              <PlayerCard key={player.id} player={player} teamName={teamName(player.teamId)} />
            ))}
          </div>
        )}
      </Async>
    </div>
  )
}
