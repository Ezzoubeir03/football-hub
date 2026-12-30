import SourceBadge from './SourceBadge'

// One badge per distinct data source found in the items shown.
export default function SourceNote({ items }) {
  const sources = [...new Set((items ?? []).map((item) => item.source))]
  return (
    <>
      {sources.map((source) => (
        <SourceBadge key={source} source={source} />
      ))}
    </>
  )
}
