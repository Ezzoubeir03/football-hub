import { Link, useSearchParams } from 'react-router-dom'
import { fetchLeagues, fetchPlayers, fetchPublishedNews, fetchTeams } from '../api/football'
import Crest from '../components/Crest'
import PageHeader from '../components/PageHeader'
import PlayerCard from '../components/PlayerCard'
import SourceBadge from '../components/SourceBadge'
import { EmptyState, ErrorState, LoadingState } from '../components/States'
import TeamCard from '../components/TeamCard'
import { useFetch } from '../hooks/useFetch'
import { formatDate } from '../utils/format'
import { matches } from '../utils/search'

function Group({ title, count, children }) {
  if (count === 0) return null
  return (
    <section className="section">
      <div className="section-head">
        <h2>
          {title} <span className="muted">({count})</span>
        </h2>
      </div>
      {children}
    </section>
  )
}

export default function SearchPage() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim()

  const leagues = useFetch(fetchLeagues)
  const teams = useFetch(fetchTeams)
  const players = useFetch(fetchPlayers)
  const news = useFetch(fetchPublishedNews)
  const all = [leagues, teams, players, news]

  if (!q) {
    return (
      <div className="page">
        <PageHeader title="Search" />
        <EmptyState title="Type something to search" text="Search teams, players, competitions and news from the box at the top." />
      </div>
    )
  }

  const loading = all.some((s) => s.loading)
  const failed = all.find((s) => s.error)

  const foundLeagues = (leagues.data ?? []).filter((l) => matches(q, l.name, l.country, l.code))
  const foundTeams = (teams.data ?? []).filter((t) => matches(q, t.name, t.shortName, t.country, t.stadium))
  const foundPlayers = (players.data ?? []).filter((p) => matches(q, p.name, p.nationality))
  const foundNews = (news.data ?? []).filter((a) => matches(q, a.title, a.summary))
  const total = foundLeagues.length + foundTeams.length + foundPlayers.length + foundNews.length
  const teamName = (id) => teams.data?.find((t) => t.id === id)?.name

  return (
    <div className="page">
      <PageHeader title={`Results for “${q}”`} />

      {loading && <LoadingState label="Searching…" />}
      {!loading && failed && <ErrorState message={failed.error} onRetry={() => all.forEach((s) => s.reload())} />}
      {!loading && !failed && total === 0 && (
        <EmptyState title="No results" text="Try a different spelling or a shorter search." />
      )}

      {!loading && !failed && total > 0 && (
        <>
          <Group title="Competitions" count={foundLeagues.length}>
            <div className="grid">
              {foundLeagues.map((league) => (
                <Link key={league.id} to={`/leagues/${league.id}`} className="card league-card">
                  <Crest name={league.name} logoUrl={league.logoUrl} />
                  <div>
                    <h3>{league.name}</h3>
                    <p className="meta">{league.country ?? 'Country not set'}</p>
                    <SourceBadge source={league.source} />
                  </div>
                </Link>
              ))}
            </div>
          </Group>
          <Group title="Teams" count={foundTeams.length}>
            <div className="grid">
              {foundTeams.map((team) => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          </Group>
          <Group title="Players" count={foundPlayers.length}>
            <div className="grid">
              {foundPlayers.map((player) => (
                <PlayerCard key={player.id} player={player} teamName={teamName(player.teamId)} />
              ))}
            </div>
          </Group>
          <Group title="News" count={foundNews.length}>
            <ul className="result-list">
              {foundNews.map((article) => (
                <li key={article.id}>
                  <Link to={`/news/${article.slug}`}>{article.title}</Link>
                  <time>{formatDate(article.publishedAt)}</time>
                </li>
              ))}
            </ul>
          </Group>
        </>
      )}
    </div>
  )
}
