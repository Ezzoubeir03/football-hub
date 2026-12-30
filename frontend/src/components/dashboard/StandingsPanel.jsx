import { Trophy } from 'lucide-react'
import { useCallback, useState } from 'react'
import { fetchStandings } from '../../api/football'
import { useFetch } from '../../hooks/useFetch'
import Panel, { Async } from '../Panel'
import SourceBadge from '../SourceBadge'
import StandingsTable from '../StandingsTable'

function StandingsView({ leagues }) {
  const [selectedId, setSelectedId] = useState(leagues[0].id)
  const league = leagues.find((l) => l.id === selectedId) ?? leagues[0]
  const fetcher = useCallback((signal) => fetchStandings(league.id, signal), [league.id])
  const standings = useFetch(fetcher)

  return (
    <Panel
      icon={Trophy}
      title="League Standings"
      to={`/leagues/${league.id}`}
      action={<SourceBadge source={league.source} />}
    >
      {leagues.length > 1 && (
        <select
          className="select"
          value={league.id}
          onChange={(event) => setSelectedId(Number(event.target.value))}
          aria-label="Choose league"
        >
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      )}
      <Async state={standings} emptyText="No table yet. No teams are registered for this league.">
        {(rows) => <StandingsTable rows={rows} limit={5} />}
      </Async>
    </Panel>
  )
}

export default function StandingsPanel({ leagues }) {
  if (leagues.data && leagues.data.length > 0) {
    return <StandingsView leagues={leagues.data} />
  }
  return (
    <Panel icon={Trophy} title="League Standings" to="/leagues">
      <Async state={leagues} emptyText="No leagues yet.">
        {() => null}
      </Async>
    </Panel>
  )
}
