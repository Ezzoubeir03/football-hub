import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, formatTime } from '../../utils/format'
import Crest from '../Crest'
import Panel, { Async } from '../Panel'
import SourceNote from '../SourceNote'

const UPCOMING = ['SCHEDULED', 'TIMED']

function pickUpcoming(matches) {
  return matches
    .filter((m) => UPCOMING.includes(m.status))
    .sort((a, b) => new Date(a.kickoffAt) - new Date(b.kickoffAt))
    .slice(0, 3)
}

export default function UpcomingPanel({ matches }) {
  const state = { ...matches, data: matches.data ? pickUpcoming(matches.data) : null }
  return (
    <Panel
      icon={CalendarDays}
      title="Upcoming Matches"
      to="/matches"
      action={<SourceNote items={state.data} />}
    >
      <Async state={state} emptyText="No upcoming matches.">
        {(rows) =>
          rows.map((match) => (
            <Link className="up-row" key={match.id} to={`/matches/${match.id}`}>
              <div className="up-top">
                <span className="up-when">
                  <strong>{formatDate(match.kickoffAt)}</strong> · {formatTime(match.kickoffAt)}
                </span>
                <span className="chip chip-league">{match.leagueName}</span>
              </div>
              <div className="up-teams">
                <Crest name={match.homeTeamName} size={28} />
                <span>{match.homeTeamName}</span>
                <span className="vs">vs</span>
                <span>{match.awayTeamName}</span>
                <Crest name={match.awayTeamName} size={28} />
              </div>
            </Link>
          ))
        }
      </Async>
    </Panel>
  )
}
