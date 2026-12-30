import { Link } from 'react-router-dom'
import Crest from './Crest'
import SourceBadge from './SourceBadge'

export default function TeamCard({ team }) {
  return (
    <Link to={`/teams/${team.id}`} className="card team-card card-link">
      <Crest name={team.name} logoUrl={team.logoUrl} />
      <div>
        <h3>{team.name}</h3>
        <p className="meta">{team.stadium ?? team.country ?? 'Details not set'}</p>
        <SourceBadge source={team.source} />
      </div>
    </Link>
  )
}
