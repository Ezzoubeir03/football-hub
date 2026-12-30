import { Link } from 'react-router-dom'
import { formatDate, formatDateTime } from '../utils/format'
import Crest from './Crest'
import SourceBadge from './SourceBadge'

const STATUS_LABEL = {
  FINISHED: 'Full time',
  SCHEDULED: 'Scheduled',
  TIMED: 'Scheduled',
  IN_PLAY: 'In play',
  PAUSED: 'Half time',
  POSTPONED: 'Postponed',
  SUSPENDED: 'Suspended',
  CANCELLED: 'Cancelled',
}

export const statusLabel = (status) => STATUS_LABEL[status] ?? status

function footText(match) {
  if (match.status === 'FINISHED') return `Full time · ${formatDate(match.kickoffAt)}`
  if (match.status === 'SCHEDULED' || match.status === 'TIMED') return formatDateTime(match.kickoffAt)
  return `${statusLabel(match.status)} · ${formatDateTime(match.kickoffAt)}`
}

export default function MatchCard({ match }) {
  const hasScore = match.homeScore != null && match.awayScore != null
  return (
    <Link to={`/matches/${match.id}`} className="match-card card-link">
      <div className="match-meta">
        <span>
          {match.leagueName}
          {match.matchday ? ` · Matchday ${match.matchday}` : ''}
        </span>
        <SourceBadge source={match.source} />
      </div>
      <div className="match-body">
        <div className="match-team">
          <Crest name={match.homeTeamName} size={44} />
          <span>{match.homeTeamName}</span>
        </div>
        <div className="match-score">
          {hasScore ? (
            <>
              <strong>{match.homeScore}</strong>
              <span>–</span>
              <strong>{match.awayScore}</strong>
            </>
          ) : (
            <span className="match-vs">VS</span>
          )}
        </div>
        <div className="match-team">
          <Crest name={match.awayTeamName} size={44} />
          <span>{match.awayTeamName}</span>
        </div>
      </div>
      <div className="match-foot">{footText(match)}</div>
    </Link>
  )
}
