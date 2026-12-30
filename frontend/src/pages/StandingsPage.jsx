import { useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchLeagues, fetchStandings } from '../api/football'
import PageHeader from '../components/PageHeader'
import { Async } from '../components/Panel'
import SourceBadge from '../components/SourceBadge'
import StandingsTable from '../components/StandingsTable'
import Tabs from '../components/Tabs'
import { useFetch } from '../hooks/useFetch'

export default function StandingsPage() {
  const [params, setParams] = useSearchParams()
  const leagues = useFetch(fetchLeagues)

  const list = leagues.data ?? []
  const requested = Number(params.get('league'))
  const league = list.find((l) => l.id === requested) ?? list[0] ?? null
  const leagueId = league?.id ?? null

  const fetcher = useCallback(
    (signal) => (leagueId ? fetchStandings(leagueId, signal) : Promise.resolve(null)),
    [leagueId],
  )
  const standings = useFetch(fetcher)
  const choose = (value) => setParams({ league: String(value) })

  return (
    <div className="page">
      <PageHeader title="Standings" subtitle="League tables, calculated from finished matches." />

      <Async state={leagues} emptyTitle="No leagues yet" emptyText="Create a league to see its table.">
        {(rows) => (
          <>
            <div className="filters">
              {rows.length <= 5 ? (
                <Tabs
                  label="League"
                  value={leagueId}
                  onChange={choose}
                  options={rows.map((l) => ({ value: l.id, label: l.name }))}
                />
              ) : (
                <select
                  className="select"
                  value={leagueId ?? ''}
                  onChange={(event) => choose(event.target.value)}
                  aria-label="Choose league"
                >
                  {rows.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <section className="card">
              <div className="widget-head">
                <div className="widget-title">
                  <h2>{league?.name}</h2>
                  {league && <SourceBadge source={league.source} />}
                </div>
                {league && (
                  <Link className="section-link" to={`/leagues/${league.id}`}>
                    League page →
                  </Link>
                )}
              </div>
              <Async state={standings} emptyTitle="No table yet" emptyText="No teams are registered for this league.">
                {(table) => (
                  <>
                    <StandingsTable rows={table} full />
                    <p className="table-legend">
                      P played · W won · D drawn · L lost · GF goals for · GA goals against · GD goal
                      difference · Pts points (3 for a win, 1 for a draw).
                    </p>
                  </>
                )}
              </Async>
            </section>
          </>
        )}
      </Async>
    </div>
  )
}
