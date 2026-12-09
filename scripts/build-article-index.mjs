import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourcePath = path.join(root, 'src', 'data', 'articles.json')
const outputPath = path.join(root, 'src', 'data', 'article-index.json')

const articles = JSON.parse(await fs.readFile(sourcePath, 'utf8'))
const wordCount = (text) => (text.match(/\b[\w'’-]+\b/g) ?? []).length

const index = articles
  .map((article) => ({
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    date: article.date,
    reads: article.reads,
    wordCounts: {
      1: wordCount(article.levels['1'].content),
      2: wordCount(article.levels['2'].content),
      3: wordCount(article.levels['3'].content),
    },
  }))
  .sort((a, b) => b.date - a.date)

await fs.writeFile(outputPath, `${JSON.stringify(index)}\n`, 'utf8')
console.log(`Article index generated: ${index.length} entries`)
