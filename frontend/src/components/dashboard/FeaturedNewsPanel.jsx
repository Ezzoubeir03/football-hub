import { CalendarDays, Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/format'
import Panel, { Async } from '../Panel'

export default function FeaturedNewsPanel({ news, leagues }) {
  const leagueName = (id) => leagues.data?.find((league) => league.id === id)?.name

  return (
    <Panel icon={Newspaper} title="Featured News" to="/news">
      <Async state={news} emptyText="No articles published yet.">
        {(items) => {
          const [first, ...rest] = items
          const league = leagueName(first.leagueId)
          return (
            <>
              <div className="news-feature">
                <div className="news-thumb">
                  {first.imageUrl ? <img src={first.imageUrl} alt="" loading="lazy" /> : <Newspaper size={42} />}
                </div>
                <div>
                  <h3>
                    <Link to={`/news/${first.slug}`}>{first.title}</Link>
                  </h3>
                  {first.summary && <p className="muted">{first.summary}</p>}
                  <div className="news-meta">
                    <CalendarDays size={15} />
                    {formatDate(first.publishedAt)}
                    {league && <span className="chip chip-league">{league}</span>}
                  </div>
                </div>
              </div>
              {rest.length > 0 && (
                <ul className="news-more">
                  {rest.map((article) => (
                    <li key={article.id}>
                      <Link to={`/news/${article.slug}`}>{article.title}</Link>
                      <time>{formatDate(article.publishedAt)}</time>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )
        }}
      </Async>
    </Panel>
  )
}
