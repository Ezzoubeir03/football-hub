import { useCallback, useMemo, useState } from 'react'
import { fetchLeagues, fetchMatchesByLeague } from '../api/football'
import MatchCard from '../components/MatchCard'
import PageHeader from '../components/PageHeader'
import { Async } from '../components/Panel'
import Tabs from '../components/Tabs'
import { useFetch } from '../hooks/useFetch'
import { dayKey, formatDayHeading } from '../utils/format'
import { matches as textMatches } from '../utils/search'

const LIVE = ['IN_PLAY', 'PAUSED']
const TABS = [
  { value: 'all', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'results', label: 'Results' },
  { value: 'live', label: 'Live' },
]
const EMPTY_TEXT = {
  all: 'There are no matches yet.',
  upcoming: 'There are no upcoming matches.',
  results: 'There are no results yet.',
  live: 'No matches are being played right now.',
}

const inTab = (match, tab) => {
  if (tab === 'upcoming') return match.status !== 'FINISHED' && match.status !== 'CANCELLED' && !LIVE.includes(match.status)
  if (tab === 'results') return match.status === 'FINISHED'
  if (tab === 'live') return LIVE.includes(match.status)
  return true
}

export default function MatchCenterPage() {
  const [tab, setTab] = useState('all')
  const [leagueId, setLeagueId] = useState('')
  const [query, setQuery] = useState('')

  const leagues = useFetch(fetchLeagues)
  const fetcher = useCallback((signal) => fetchMatchesByLeague(leagueId, signal), [leagueId])
  const matches = useFetch(fetcher)

  const groups = useMemo(() => {
    const rows = (matches.data ?? []).filter(
      (m) => inTab(m, tab) && textMatches(query, m.homeTeamName, m.awayTeamName),
    )
    const ascending = tab === 'upcoming'
    rows.sort((a, b) => (ascending ? 1 : -1) * (new Date(a.kickoffAt) - new Date(b.kickoffAt)))
    const byDay = new Map()
    rows.forEach((m) => {
      const key = dayKey(m.kickoffAt)
      if (!byDay.has(key)) byDay.set(key, { key, heading: formatDayHeading(m.kickoffAt), items: [] })
      byDay.get(key).items.push(m)
    })
    return [...byDay.values()]
  }, [matches.data, tab, query])

  const state = { ...matches, data: matches.data ? groups : null }
  const filtering = query.trim() !== '' || leagueId !== ''

  return (
    <div className="page">
      <PageHeader title="Match Center" subtitle="Fixtures and results across all competitions." />

      <div className="filters">
        <Tabs options={TABS} value={tab} onChange={setTab} label="Match status" />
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
        <input
          className="search"
          type="search"
          placeholder="Search by team"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search matches by team"
        />
      </div>

      <Async
        state={state}
        emptyTitle={filtering ? 'No matches match your filters' : 'No matches'}
        emptyText={filtering ? 'Try a different league or search.' : EMPTY_TEXT[tab]}
      >
        {(days) =>
          days.map((day) => (
            <section key={day.key}>
              <h2 className="day-heading">{day.heading}</h2>
              <div className="grid-2">
                {day.items.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          ))
        }
      </Async>
    </div>
  )
}
