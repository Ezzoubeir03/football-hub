import {
  fetchFinishedMatches,
  fetchLatestNews,
  fetchLeagues,
  fetchScheduledMatches,
} from '../api/football'
import DataSection from '../components/DataSection'
import LeagueTableWidget from '../components/LeagueTableWidget'
import MatchCard from '../components/MatchCard'
import NewsCard from '../components/NewsCard'
import { useFetch } from '../hooks/useFetch'

function Stat({ value, label }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function DashboardPage() {
  const leagues = useFetch(fetchLeagues)
  const finished = useFetch(fetchFinishedMatches)
  const scheduled = useFetch(fetchScheduledMatches)
  const news = useFetch(fetchLatestNews)

  const hasDemo = [...(finished.data ?? []), ...(scheduled.data ?? [])].some(
    (match) => match.source === 'DEMO',
  )
  const count = (state) => (state.data ? state.data.length : '–')

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Results, fixtures, tables and news at a glance.</p>
      </div>

      {hasDemo && (
        <div className="notice" role="note">
          Demo data: the matches and tables below are sample data for development, not real football
          results. Every item is labelled with its source.
        </div>
      )}

      <div className="stats">
        <Stat value={count(leagues)} label="Leagues" />
        <Stat value={count(finished)} label="Results" />
        <Stat value={count(scheduled)} label="Upcoming fixtures" />
      </div>

      <DataSection
        title="Latest results"
        to="/matches"
        linkLabel="Match Center"
        state={finished}
        emptyTitle="No results yet"
        emptyText="Finished matches will appear here."
      >
        {(data) => (
          <div className="grid-2">
            {data
              .slice()
              .reverse()
              .slice(0, 4)
              .map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
          </div>
        )}
      </DataSection>

      <DataSection
        title="Upcoming fixtures"
        to="/matches"
        linkLabel="Match Center"
        state={scheduled}
        emptyTitle="No upcoming fixtures"
        emptyText="Scheduled matches will appear here."
      >
        {(data) => (
          <div className="grid-2">
            {data.slice(0, 4).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </DataSection>

      <DataSection
        title="League tables"
        to="/leagues"
        linkLabel="All leagues"
        state={leagues}
        emptyTitle="No leagues yet"
        emptyText="Leagues will appear here."
      >
        {(data) => (
          <div className="grid-2">
            {data.slice(0, 2).map((league) => (
              <LeagueTableWidget key={league.id} league={league} />
            ))}
          </div>
        )}
      </DataSection>

      <DataSection
        title="Latest news"
        to="/news"
        linkLabel="All news"
        state={news}
        emptyTitle="No news yet"
        emptyText="Published articles will appear here."
      >
        {(data) => (
          <div className="grid-3">
            {data.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </DataSection>
    </div>
  )
}