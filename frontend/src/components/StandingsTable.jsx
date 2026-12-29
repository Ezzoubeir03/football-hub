import Crest from './Crest'

export default function StandingsTable({ rows, limit }) {
  const shown = limit ? rows.slice(0, limit) : rows
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th>P</th>
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={row.teamId} className={row.position === 1 ? 'leader' : undefined}>
              <td>{row.position}</td>
              <td>
                <div className="team-cell">
                  <Crest name={row.teamName} size={24} />
                  {row.teamName}
                </div>
              </td>
              <td>{row.played}</td>
              <td>{row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}</td>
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