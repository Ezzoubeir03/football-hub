import api from './client'

const get = (url, config) => api.get(url, config).then((response) => response.data)

export const fetchLeagues = (signal) => get('/api/leagues', { signal })

export const fetchFinishedMatches = (signal) =>
  get('/api/matches', { params: { status: 'FINISHED' }, signal })

export const fetchScheduledMatches = (signal) =>
  get('/api/matches', { params: { status: 'SCHEDULED' }, signal })

export const fetchLatestNews = (signal) =>
  get('/api/news', { params: { size: 3 }, signal }).then((page) => page.content)

export const fetchStandings = (leagueId, signal) =>
  get(`/api/leagues/${leagueId}/standings`, { signal })