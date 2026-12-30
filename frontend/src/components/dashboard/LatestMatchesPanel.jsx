import { CircleDot } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatShortDate } from '../../utils/format'
import Crest from '../Crest'
import Panel, { Async } from '../Panel'
import SourceNote from '../SourceNote'

const LIVE = ['IN_PLAY', 'PAUSED']

// Live matches first, then the most recent finished matches.
function pickLatest(matches) {
  return matches
    .filter((m) => LIVE.includes(m.status) || (m.status === 'FINISHED' && m.homeScore != null))
    .sort(
      (a, b) =>
        Number(LIVE.includes(b.status)) - Number(LIVE.includes(a.status)) ||
        new Date(b.kickoffAt) - new Date(a.kickoffAt),
    )
    .slice(0, 3)
}

function MatchRow({ match }) {
  const live = LIVE.includes(match.status)
  const score = (value) => value ?? '–'
  return (
    <Link className="match-row" to={`/matches/${match.id}`}>
      <div className="mr-team">
        <Crest name={match.homeTeamName} size={40} />
        <span>{match.homeTeamName}</span>
      </div>
      <div className="mr-score">
        <span className={`chip ${live ? 'chip-live' : 'chip-muted'}`}>{live ? 'LIVE' : 'FT'}</span>
        <strong>
          {score(match.homeScore)} – {score(match.awayScore)}
        </strong>
      </div>
      <div className="mr-team">
        <Crest name={match.awayTeamName} size={40} />
        <span>{match.awayTeamName}</span>
      </div>
      <div className="mr-meta">
        <span className="chip chip-muted">{formatShortDate(match.kickoffAt)}</span>
        <small>{match.leagueName}</small>
      </div>
    </Link>
  )
}

export default function LatestMatchesPanel({ matches }) {
  const state = { ...matches, data: matches.data ? pickLatest(matches.data) : null }
  return (
    <Panel
      icon={CircleDot}
      title="Latest Matches"
      to="/matches"
      action={<SourceNote items={state.data} />}
    >
      <Async state={state} emptyText="No results yet.">
        {(rows) => rows.map((match) => <MatchRow key={match.id} match={match} />)}
      </Async>
    </Panel>
  )
}
