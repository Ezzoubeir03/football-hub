import { Link } from 'react-router-dom'
import Crest from './Crest'
import SourceBadge from './SourceBadge'

export default function PlayerCard({ player, teamName }) {
  const details = [teamName, player.position].filter(Boolean).join(' · ')
  return (
    <Link to={`/players/${player.id}`} className="card team-card card-link">
      <Crest name={player.name} logoUrl={player.photoUrl} />
      <div className="person-body">
        <h3>{player.name}</h3>
        <p className="meta">{details || 'Details not set'}</p>
        <SourceBadge source={player.source} />
      </div>
      {player.shirtNumber != null && <span className="shirt">#{player.shirtNumber}</span>}
    </Link>
  )
}
