import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import articleIndex from '../data/article-index.json'
import type { ArticleSummary, Level } from '../types'
import { PAGESIZE } from '../lib/util'
import { setMyLevel } from '../lib/store'
import { t } from '../i18n'
import type { Lang } from '../i18n'
import NewsCard from '../components/NewsCard'
import { KeyButton } from '../components/KeyButton'

const ALL = articleIndex as unknown as ArticleSummary[]

const LEVEL_INFO: Record<Level, { zh: string; en: string }> = {
  1: {
    zh: '句子短、用词常见，适合轻松开始。',
    en: 'Short sentences and common words, easy to start.',
  },
  2: {
    zh: '表达更自然，内容有更多细节。',
    en: 'More natural language with additional detail.',
  },
  3: {
    zh: '真实新闻英语，适合进一步挑战。',
    en: 'Real news English for a bigger challenge.',
  },
}

export default function NewsList({ lang, level }: { lang: Lang; level: Level }) {
  const [page, setPage] = useState(1)
  const lv = level

  useEffect(() => {
    setPage(1)
    setMyLevel(lv)
  }, [lv])

  const items = useMemo(
    () => ALL.slice().sort((a, b) => b.date - a.date),
    [lv],
  )

  const total = Math.max(1, Math.ceil(items.length / PAGESIZE))
  const current = Math.min(Math.max(1, page), total)
  const slice = items.slice((current - 1) * PAGESIZE, current * PAGESIZE)
  const from = items.length ? (current - 1) * PAGESIZE + 1 : 0
  const to = Math.min(current * PAGESIZE, items.length)

  const goto = (nextPage: number) => {
    setPage(Math.min(Math.max(1, nextPage), total))
    window.scrollTo(0, 0)
  }

  return (
    <div className="simple-page simple-list-page">
      <section className="simple-list-header">
        <Link to="/" className="simple-back">
          ← {lang === 'zh' ? '首页' : 'Home'}
        </Link>
        <span className="simple-eyebrow">{lang === 'zh' ? '新闻列表' : 'NEWS'}</span>
        <h1>{lang === 'zh' ? `Level ${lv} 新闻` : `Level ${lv} news`}</h1>
        <p>{LEVEL_INFO[lv][lang]}</p>

        <div className="simple-level-picker compact" aria-label={lang === 'zh' ? '选择阅读难度' : 'Choose reading level'}>
          {([1, 2, 3] as Level[]).map((n) => (
            <Link key={n} to={`/news/level-${n}`} className={n === lv ? 'active' : ''}>
              {t('level_n', lang, { n })}
            </Link>
          ))}
        </div>
      </section>

      <div className="simple-news-list">
        {slice.map((article) => (
          <NewsCard key={article.slug} article={article} lang={lang} titleLevel={lv} meta="words" />
        ))}
      </div>

      <div className="simple-pagebar">
        <span>
          {t('page_info', lang, { from, to, total: items.length })}
        </span>
        <div>
          {current > 1 && (
            <KeyButton onClick={() => goto(current - 1)}>
              <span>← {t('prev', lang)}</span>
            </KeyButton>
          )}
          {current < total && (
            <KeyButton onClick={() => goto(current + 1)}>
              <span>{t('next', lang)} →</span>
            </KeyButton>
          )}
        </div>
      </div>
    </div>
  )
}
