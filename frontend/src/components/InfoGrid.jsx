// A grid of label/value facts. Items with an empty value are skipped.
export default function InfoGrid({ items }) {
  return (
    <dl className="info-grid">
      {items
        .filter((item) => item.value != null && item.value !== '')
        .map((item) => (
          <div className="info-item" key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
    </dl>
  )
}
