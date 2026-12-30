import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import LeaguesPage from './pages/LeaguesPage'
import LeagueDetailPage from './pages/LeagueDetailPage'
import ComingSoonPage from './pages/ComingSoonPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="leagues" element={<LeaguesPage />} />
        <Route path="leagues/:id" element={<LeagueDetailPage />} />
        <Route path="matches" element={<ComingSoonPage title="Match Center" />} />
        <Route path="standings" element={<ComingSoonPage title="Standings" />} />
        <Route path="teams" element={<ComingSoonPage title="Teams" />} />
        <Route path="players" element={<ComingSoonPage title="Players" />} />
        <Route path="news" element={<ComingSoonPage title="News" />} />
        <Route path="login" element={<ComingSoonPage title="Sign in" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
