import { Link } from 'react-router-dom'
import { EmptyState, ErrorState, LoadingState } from './States'

// A titled dashboard section that handles loading, error and empty states for its data.
export default function DataSection({ title, to, linkLabel = 'View all', state, emptyTitle, emptyText, children }) {
  const { data, loading, error, reload } = state
  return (
    <section className="section">
      <div className="section-head">
        <h2>{title}</h2>
        {to && (
          <Link className="section-link" to={to}>
            {linkLabel}
          </Link>
        )}
      </div>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data && (data.length === 0 ? <EmptyState title={emptyTitle} text={emptyText} /> : children(data))}
    </section>
  )
}