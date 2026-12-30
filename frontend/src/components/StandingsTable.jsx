import { Link } from 'react-router-dom'
import Crest from './Crest'

export default function StandingsTable({ rows, limit, full = false }) {
  const shown = limit ? rows.slice(0, limit) : rows
  const signed = (value) => (value > 0 ? `+${value}` : value)

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th>P</th>
            {full && (
              <>
                <th>W</th>
                <th>D</th>
                <th>L</th>
                <th>GF</th>
                <th>GA</th>
              </>
            )}
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={row.teamId} className={row.position === 1 ? 'leader' : undefined}>
              <td>{row.position}</td>
              <td>
                <Link className="team-cell" to={`/teams/${row.teamId}`}>
                  <Crest name={row.teamName} size={24} />
                  {row.teamName}
                </Link>
              </td>
              <td>{row.played}</td>
              {full && (
                <>
                  <td>{row.won}</td>
                  <td>{row.draw}</td>
                  <td>{row.lost}</td>
                  <td>{row.goalsFor}</td>
                  <td>{row.goalsAgainst}</td>
                </>
              )}
              <td>{signed(row.goalDifference)}</td>
              <td>
                <strong>{row.points}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
