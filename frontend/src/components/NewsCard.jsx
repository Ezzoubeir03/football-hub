import { Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../utils/format'

export default function NewsCard({ article }) {
  return (
    <Link to={`/news/${article.slug}`} className="card news-card card-link">
      <div className="news-card-thumb">
        {article.imageUrl ? <img src={article.imageUrl} alt="" loading="lazy" /> : <Newspaper size={30} />}
      </div>
      <span className="news-date">{formatDate(article.publishedAt)}</span>
      <h3>{article.title}</h3>
      {article.summary && <p>{article.summary}</p>}
    </Link>
  )
}
