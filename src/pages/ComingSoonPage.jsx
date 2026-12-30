import { EmptyState } from '../components/States'

export default function ComingSoonPage({ title }) {
  return (
    <div className="page">
      <div className="page-header">
        <h1>{title}</h1>
      </div>
      <EmptyState title="Coming soon" text="This page is not built yet." />
    </div>
  )
}
