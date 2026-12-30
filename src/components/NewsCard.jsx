import { formatDate } from '../utils/format'

export default function NewsCard({ article }) {
  return (
    <article className="card news-card">
      <span className="news-date">{formatDate(article.publishedAt)}</span>
      <h3>{article.title}</h3>
      {article.summary && <p>{article.summary}</p>}
    </article>
  )
}
