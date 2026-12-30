const LABELS = {
  DEMO: ['Demo data', 'warning'],
  MANUAL: ['Admin entry', 'info'],
  API: ['Provider data', 'success'],
}

// Every football record shows where its data comes from.
export default function SourceBadge({ source }) {
  const [label, tone] = LABELS[source] ?? [source, 'neutral']
  return <span className={`badge badge-${tone}`}>{label}</span>
}
