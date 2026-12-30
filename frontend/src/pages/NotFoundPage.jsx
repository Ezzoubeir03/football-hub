import { Link } from 'react-router-dom'
import { EmptyState } from '../components/States'

export default function NotFoundPage() {
  return (
    <div className="page">
      <EmptyState title="Page not found" text="The address you opened does not exist." />
      <p style={{ textAlign: 'center' }}>
        <Link className="button" to="/">
          Back to dashboard
        </Link>
      </p>
    </div>
  )
}
