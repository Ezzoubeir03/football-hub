import api from './client'

const get = (url, config) => api.get(url, config).then((response) => response.data)

// ----- leagues -----
export const fetchLeagues = (signal) => get('/api/leagues', { signal })
export const fetchLeague = (id, signal) => get(`/api/leagues/${id}`, { signal })
export const fetchLeagueTeams = (id, signal) => get(`/api/leagues/${id}/teams`, { signal })
export const fetchStandings = (leagueId, signal) =>
  get(`/api/leagues/${leagueId}/standings`, { signal })

// ----- teams -----
export const fetchTeams = (signal) => get('/api/teams', { signal })
export const fetchTeam = (id, signal) => get(`/api/teams/${id}`, { signal })
export const fetchTeamPlayers = (id, signal) => get(`/api/teams/${id}/players`, { signal })
export const fetchTeamMatches = (id, signal) => get(`/api/teams/${id}/matches`, { signal })

// ----- players -----
export const fetchPlayers = (signal) => get('/api/players', { signal })
export const fetchPlayer = (id, signal) => get(`/api/players/${id}`, { signal })

// ----- matches -----
export const fetchMatches = (signal) => get('/api/matches', { signal })
export const fetchMatch = (id, signal) => get(`/api/matches/${id}`, { signal })
export const fetchLeagueMatches = (id, signal) =>
  get('/api/matches', { params: { leagueId: id }, signal })
export const fetchMatchesByLeague = (leagueId, signal) =>
  get('/api/matches', { params: leagueId ? { leagueId } : {}, signal })

// ----- news -----
export const fetchNewsPage = ({ page = 0, size = 9, leagueId } = {}, signal) =>
  get('/api/news', { params: { page, size, ...(leagueId ? { leagueId } : {}) }, signal })
export const fetchLatestNews = (signal) =>
  fetchNewsPage({ size: 3 }, signal).then((result) => result.content)
export const fetchPublishedNews = (signal) =>
  fetchNewsPage({ size: 50 }, signal).then((result) => result.content)
export const fetchArticle = (slug, signal) =>
  get(`/api/news/${encodeURIComponent(slug)}`, { signal })
