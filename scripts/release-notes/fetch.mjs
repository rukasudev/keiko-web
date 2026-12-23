// Fetches the bodies of the pull requests merged into rukasudev/keiko-bot's release/v1
// (read only, through the gh CLI) into prs.json, the source check.mjs reads.
// Usage: node scripts/release-notes/fetch.mjs [--from 33] [--to 87] [--texts <dir>]
// --texts names a folder of <number>.md files used for a PR whose body is empty.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = 'rukasudev/keiko-bot'
const BRANCH = 'release/v1'

const option = (name, fallback) => {
  const index = process.argv.indexOf(name)
  return index > -1 ? process.argv[index + 1] : fallback
}

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' })

const from = Number(option('--from', 33))
const to = Number(option('--to', 87))
const texts = option('--texts', null)
const prs = []

for (let number = from; number <= to; number++) {
  const pr = JSON.parse(
    gh('pr', 'view', String(number), '-R', REPO, '--json',
      'number,title,url,state,mergedAt,baseRefName,mergeCommit,body'),
  )
  if (pr.state !== 'MERGED') continue
  const status = gh('api', `repos/${REPO}/compare/${BRANCH}...${pr.mergeCommit.oid}`,
    '-q', '.status').trim()
  if (!['behind', 'identical'].includes(status)) continue
  let body = pr.body || ''
  let source = 'github'
  const saved = texts && join(texts, `${number}.md`)
  if (body.trim().length < 300 && saved && existsSync(saved)) {
    body = readFileSync(saved, 'utf8')
    source = 'saved text'
  }
  prs.push({ number, title: pr.title, url: pr.url, mergedAt: pr.mergedAt, source, body })
  console.log(`#${number} ${source} ${body.length} chars`)
}

writeFileSync(join(HERE, 'prs.json'), JSON.stringify(prs, null, 2) + '\n')
console.log(`${prs.length} pull requests in ${BRANCH}`)
