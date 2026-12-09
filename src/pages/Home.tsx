import { Link } from 'react-router-dom'
import articleIndex from '../data/article-index.json'
import type { ArticleSummary, Level } from '../types'
import { setMyLevel, useApp } from '../lib/store'
import { t } from '../i18n'
import type { Lang } from '../i18n'
import NewsCard from '../components/NewsCard'

const LATEST = (articleIndex as unknown as ArticleSummary[]).slice(0, 20)

const LEVEL_INFO: Record<Level, { zh: string; en: string }> = {
  1: { zh: '短句与常用词', en: 'Short and easy' },
  2: { zh: '更自然的表达', en: 'Natural English' },
  3: { zh: '真实新闻英语', en: 'Real news English' },
}

export default function Home({ lang }: { lang: Lang }) {
  const { state } = useApp()
  const myLevel = (state.myLevel ?? 1) as Level

  return (
    <div className="simple-page">
      <section className="simple-hero">
        <span className="simple-eyebrow">LEVEL READ</span>
        <h1>{lang === 'zh' ? '简单英语新闻' : 'English news made simple'}</h1>
        <p>
          {lang === 'zh'
            ? '每天几分钟，选一个难度，读一篇真正的英语新闻。'
            : 'A few minutes a day. Pick your level and read one real news story.'}
        </p>

        <div className="simple-level-picker" aria-label={lang === 'zh' ? '选择阅读难度' : 'Choose reading level'}>
          {([1, 2, 3] as Level[]).map((n) => (
            <button
              type="button"
              key={n}
              className={n === myLevel ? 'active' : ''}
              onClick={() => setMyLevel(n)}
            >
              <strong>{t('level_n', lang, { n })}</strong>
              <span>{LEVEL_INFO[n][lang]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="simple-section">
        <div className="simple-section-head">
          <div>
            <span>{lang === 'zh' ? '最新内容' : 'Latest'}</span>
            <h2>{lang === 'zh' ? '今天读什么？' : 'What to read today'}</h2>
          </div>
          <Link to={`/news/level-${myLevel}`}>
            {lang === 'zh' ? `全部 ${t('level_n', lang, { n: myLevel })}` : `All ${t('level_n', lang, { n: myLevel })}`}
          </Link>
        </div>

        <div className="simple-news-list">
          {LATEST.map((article) => (
            <NewsCard
              key={article.slug}
              article={article}
              lang={lang}
              titleLevel={myLevel}
              meta="words"
            />
          ))}
        </div>

        <Link className="simple-view-all" to={`/news/level-${myLevel}`}>
          {lang === 'zh' ? '查看全部新闻' : 'View all news'}
          <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  )
}
