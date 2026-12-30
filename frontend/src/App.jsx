import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import LeagueDetailPage from './pages/LeagueDetailPage'
import LeaguesPage from './pages/LeaguesPage'
import MatchCenterPage from './pages/MatchCenterPage'
import MatchDetailPage from './pages/MatchDetailPage'
import NewsArticlePage from './pages/NewsArticlePage'
import NewsPage from './pages/NewsPage'
import NotFoundPage from './pages/NotFoundPage'
import PlayerDetailPage from './pages/PlayerDetailPage'
import PlayersPage from './pages/PlayersPage'
import SearchPage from './pages/SearchPage'
import StandingsPage from './pages/StandingsPage'
import TeamDetailPage from './pages/TeamDetailPage'
import TeamsPage from './pages/TeamsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="leagues" element={<LeaguesPage />} />
        <Route path="leagues/:id" element={<LeagueDetailPage />} />
        <Route path="matches" element={<MatchCenterPage />} />
        <Route path="matches/:id" element={<MatchDetailPage />} />
        <Route path="standings" element={<StandingsPage />} />
        <Route path="teams" element={<TeamsPage />} />
        <Route path="teams/:id" element={<TeamDetailPage />} />
        <Route path="players" element={<PlayersPage />} />
        <Route path="players/:id" element={<PlayerDetailPage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="news/:slug" element={<NewsArticlePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
