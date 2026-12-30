import Crest from './Crest'
import SourceBadge from './SourceBadge'

export default function TeamCard({ team }) {
  return (
    <article className="card team-card">
      <Crest name={team.name} logoUrl={team.logoUrl} />
      <div>
        <h3>{team.name}</h3>
        <p className="meta">{team.stadium ?? team.country ?? 'Details not set'}</p>
        <SourceBadge source={team.source} />
      </div>
    </article>
  )
}
