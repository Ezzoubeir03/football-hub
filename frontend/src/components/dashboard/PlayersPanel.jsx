import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import Crest from '../Crest'
import Panel, { Async } from '../Panel'
import SourceNote from '../SourceNote'

export default function PlayersPanel({ players, teams }) {
  const state = {
    loading: players.loading || teams.loading,
    error: players.error || teams.error,
    data: players.data && teams.data ? players.data.slice(0, 5) : null,
    reload: () => {
      players.reload()
      teams.reload()
    },
  }
  const teamName = (id) => teams.data?.find((team) => team.id === id)?.name ?? 'No team'

  return (
    <Panel icon={Star} title="Featured Players" to="/players" action={<SourceNote items={state.data} />}>
      <Async state={state} emptyText="No players yet.">
        {(rows) =>
          rows.map((player, index) => (
            <Link className="player-row" key={player.id} to={`/players/${player.id}`}>
              <span className="rank">{index + 1}</span>
              <Crest name={player.name} size={40} />
              <div className="player-info">
                <strong>{player.name}</strong>
                <small>
                  {teamName(player.teamId)}
                  {player.position ? ` · ${player.position}` : ''}
                </small>
              </div>
              {player.shirtNumber != null && <span className="shirt">#{player.shirtNumber}</span>}
            </Link>
          ))
        }
      </Async>
    </Panel>
  )
}
