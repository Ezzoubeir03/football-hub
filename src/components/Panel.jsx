import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ErrorState, LoadingState } from './States'

// A titled dashboard card with an optional "View all" link and extra header content.
export default function Panel({ icon: Icon, title, to, linkLabel = 'View all', action, className = '', children }) {
  return (
    <section className={`panel ${className}`}>
      <header className="panel-head">
        <h2>
          {Icon && <Icon size={19} />}
          {title}
        </h2>
        {action}
        {to && (
          <Link className="panel-link" to={to}>
            {linkLabel}
            <ArrowRight size={14} />
          </Link>
        )}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  )
}

// Shows loading, error or empty text; otherwise calls children(data).
export function Async({ state, emptyText, children }) {
  const { data, loading, error, reload } = state
  if (loading) return <LoadingState />
  if (error) return <ErrorState message={error} onRetry={reload} />
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return <p className="panel-empty">{emptyText}</p>
  }
  return children(data)
}
