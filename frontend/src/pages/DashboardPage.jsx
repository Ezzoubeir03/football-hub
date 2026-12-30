import {
  fetchLatestNews,
  fetchLeagues,
  fetchMatches,
  fetchPlayers,
  fetchTeams,
} from '../api/football'
import FeaturedNewsPanel from '../components/dashboard/FeaturedNewsPanel'
import HeroBanner from '../components/dashboard/HeroBanner'
import LatestMatchesPanel from '../components/dashboard/LatestMatchesPanel'
import PlayersPanel from '../components/dashboard/PlayersPanel'
import PromoBanner from '../components/dashboard/PromoBanner'
import StandingsPanel from '../components/dashboard/StandingsPanel'
import UpcomingPanel from '../components/dashboard/UpcomingPanel'
import { useFetch } from '../hooks/useFetch'

export default function DashboardPage() {
  const leagues = useFetch(fetchLeagues)
  const matches = useFetch(fetchMatches)
  const teams = useFetch(fetchTeams)
  const players = useFetch(fetchPlayers)
  const news = useFetch(fetchLatestNews)

  const hasDemo = (matches.data ?? []).some((match) => match.source === 'DEMO')

  return (
    <div className="page">
      {hasDemo && (
        <div className="notice" role="note">
          Demo data: the matches, tables and players below are sample data for development, not real
          football results. Every item is labelled with its source.
        </div>
      )}

      <HeroBanner leagues={leagues} teams={teams} matches={matches} />

      <div className="dash-row dash-row-top">
        <LatestMatchesPanel matches={matches} />
        <StandingsPanel leagues={leagues} />
        <PlayersPanel players={players} teams={teams} />
      </div>

      <div className="dash-row dash-row-bottom">
        <FeaturedNewsPanel news={news} leagues={leagues} />
        <UpcomingPanel matches={matches} />
        <PromoBanner />
      </div>
    </div>
  )
}
