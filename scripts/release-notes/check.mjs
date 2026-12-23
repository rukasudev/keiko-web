// Checks the v1 changelog (dictionaries/release-v1-changelog.json) against the pull
// request bodies in prs.json: every entry names a merged PR, quotes words that appear in
// its body as evidence, has a known category and one line in English and Portuguese; every
// PR has an entry or a reason it has none. Prints the count per category.
// Usage: node scripts/release-notes/check.mjs
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..', '..')
const prs = JSON.parse(readFileSync(join(HERE, 'prs.json'), 'utf8'))
const changelog = JSON.parse(
  readFileSync(join(ROOT, 'dictionaries', 'release-v1-changelog.json'), 'utf8'),
)

const flat = (text) => text.replace(/[*`_]/g, '').replace(/\s+/g, ' ').toLowerCase()
const bodies = new Map(prs.map((pr) => [pr.number, flat(pr.body)]))
const categories = new Map(changelog.categories.map((category) => [category.id, category]))
const problems = []
const counts = new Map()
const covered = new Set()

for (const category of changelog.categories) {
  for (const lang of ['en', 'pt']) {
    if (!category[lang]) problems.push(`category ${category.id} has no ${lang} name`)
  }
}

changelog.entries.forEach((entry, index) => {
  const where = `entry ${index + 1} (#${entry.pr})`
  if (!bodies.has(entry.pr)) problems.push(`${where}: no merged PR #${entry.pr} in release/v1`)
  if (!categories.has(entry.category)) problems.push(`${where}: unknown category ${entry.category}`)
  for (const lang of ['en', 'pt']) {
    const line = entry[lang] || ''
    if (!line.trim()) problems.push(`${where}: no ${lang} line`)
    if (/[\n—–]/.test(line)) problems.push(`${where}: ${lang} line has a break or a dash`)
    if (line.length > 180) problems.push(`${where}: ${lang} line is ${line.length} characters`)
  }
  const evidence = flat(entry.evidence || '')
  if (evidence.length < 15) problems.push(`${where}: evidence too short`)
  else if (bodies.has(entry.pr) && !bodies.get(entry.pr).includes(evidence)) {
    problems.push(`${where}: evidence not found in the PR body: "${entry.evidence}"`)
  }
  counts.set(entry.category, (counts.get(entry.category) || 0) + 1)
  covered.add(entry.pr)
})

const skipped = new Map((changelog.skipped || []).map((skip) => [skip.pr, skip.why]))
for (const pr of prs) {
  if (!covered.has(pr.number) && !skipped.has(pr.number)) {
    problems.push(`#${pr.number} has no entry and no reason in skipped`)
  }
}

for (const category of changelog.categories) {
  console.log(`${category.en}: ${counts.get(category.id) || 0}`)
}
console.log(`${changelog.entries.length} entries from ${covered.size} of ${prs.length} PRs`)
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
