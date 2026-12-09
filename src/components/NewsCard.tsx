import { Link } from 'react-router-dom'
import type { ArticleSummary, Level } from '../types'
import { formatDate } from '../lib/util'
import { t } from '../i18n'
import type { Lang } from '../i18n'

export default function NewsCard({
  article,
  lang,
  titleLevel = 1,
  meta = 'words',
}: {
  article: ArticleSummary
  lang: Lang
  titleLevel?: Level
  meta?: 'reads' | 'words'
}) {
  return (
    <article className="simple-news-card">
      <div className="simple-news-meta">
        <time>{formatDate(article.date, lang)}</time>
        <span>
          {meta === 'reads'
            ? t('reads', lang, { n: article.reads })
            : t('words_count', lang, { n: article.wordCounts[String(titleLevel) as '1' | '2' | '3'] })}
        </span>
      </div>

      <h2>
        <Link to={`/news/level-${titleLevel}/${article.slug}`}>{article.title}</Link>
      </h2>
      <p className="simple-news-summary">{article.summary}</p>

      <div className="simple-level-links" aria-label={lang === 'zh' ? '选择难度' : 'Choose a level'}>
        {([1, 2, 3] as Level[]).map((n) => (
          <Link
            key={n}
            to={`/news/level-${n}/${article.slug}`}
            className={n === titleLevel ? 'active' : ''}
          >
            {t('level_n', lang, { n })}
          </Link>
        ))}
      </div>
    </article>
  )
}
