import api from './client'

const get = (url, config) => api.get(url, config).then((response) => response.data)

export const fetchLeagues = (signal) => get('/api/leagues', { signal })

export const fetchLeague = (id, signal) => get(`/api/leagues/${id}`, { signal })

export const fetchLeagueTeams = (id, signal) => get(`/api/leagues/${id}/teams`, { signal })

export const fetchLeagueMatches = (id, signal) =>
  get('/api/matches', { params: { leagueId: id }, signal })

export const fetchStandings = (leagueId, signal) =>
  get(`/api/leagues/${leagueId}/standings`, { signal })

export const fetchMatches = (signal) => get('/api/matches', { signal })

export const fetchTeams = (signal) => get('/api/teams', { signal })

export const fetchPlayers = (signal) => get('/api/players', { signal })

export const fetchFinishedMatches = (signal) =>
  get('/api/matches', { params: { status: 'FINISHED' }, signal })

export const fetchScheduledMatches = (signal) =>
  get('/api/matches', { params: { status: 'SCHEDULED' }, signal })

export const fetchLatestNews = (signal) =>
  get('/api/news', { params: { size: 3 }, signal }).then((page) => page.content)
