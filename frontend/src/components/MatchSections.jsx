import DataSection from './DataSection'
import MatchCard from './MatchCard'

// Upcoming fixtures and results from one list of matches.
export default function MatchSections({ matches }) {
  const subset = (predicate) => ({
    ...matches,
    data: matches.data ? matches.data.filter(predicate) : null,
  })
  const upcoming = subset((m) => m.status !== 'FINISHED' && m.status !== 'CANCELLED')
  const results = subset((m) => m.status === 'FINISHED')

  return (
    <>
      <DataSection
        title="Upcoming fixtures"
        state={upcoming}
        emptyTitle="No upcoming fixtures"
        emptyText="Scheduled matches will appear here."
      >
        {(data) => (
          <div className="grid-2">
            {data.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </DataSection>

      <DataSection
        title="Results"
        state={results}
        emptyTitle="No results yet"
        emptyText="Finished matches will appear here."
      >
        {(data) => (
          <div className="grid-2">
            {data
              .slice()
              .reverse()
              .map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
          </div>
        )}
      </DataSection>
    </>
  )
}
