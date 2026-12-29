// Lists the published repository advisories that cover the versions locked in
// package-lock.json. No dependency: runs before any install.
// Usage: node advisory-watch.mjs <report.md>
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'

const SOURCES = [
  'vercel/next.js',
  'opennextjs/opennextjs-cloudflare',
  'opennextjs/opennextjs-aws',
]
const PACKAGES = ['next', '@opennextjs/cloudflare', '@opennextjs/aws']

const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'))
const installed = Object.fromEntries(
  PACKAGES.map((name) => [name, lock.packages[`node_modules/${name}`]?.version])
)
for (const [name, version] of Object.entries(installed)) {
  if (!version) throw new Error(`${name} not found in package-lock.json`)
}

async function get(url) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'advisory-watch' }
  const token = process.env.GITHUB_TOKEN
  let res = await fetch(url, { headers: token ? { ...headers, Authorization: `Bearer ${token}` } : headers })
  // The workflow token is scoped to this repository: fall back to anonymous reads
  if (token && [401, 403, 404].includes(res.status)) res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`${res.status} on ${url}`)
  return res
}

async function advisories(repo) {
  let url = `https://api.github.com/repos/${repo}/security-advisories?state=published&per_page=100`
  const all = []
  while (url) {
    const res = await get(url)
    all.push(...(await res.json()))
    url = res.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1]
  }
  return all
}

// Returns <0, 0 or >0. A pre-release sorts before its release.
function compare(a, b) {
  const parse = (v) => {
    const match = v.match(/^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(-[0-9A-Za-z.-]+)?$/)
    if (!match) throw new Error(`Unreadable version "${v}"`)
    return { nums: [1, 2, 3].map((i) => Number(match[i] ?? 0)), pre: match[4] ?? '' }
  }
  const x = parse(a)
  const y = parse(b)
  for (let i = 0; i < 3; i++) if (x.nums[i] !== y.nums[i]) return x.nums[i] - y.nums[i]
  if (x.pre === y.pre) return 0
  if (!x.pre) return 1
  if (!y.pre) return -1
  return x.pre.localeCompare(y.pre, 'en', { numeric: true })
}

// Ranges are typed by hand by each maintainer: ">= 16.0.0, <= 16.5.1",
// "=>14.0 <14.2.25", "> 16.0.0 <= 16.4.0"... Returns null when unreadable, so
// that the advisory is listed for a manual check instead of being skipped.
function inRange(version, range) {
  const line = (range ?? '').trim().match(/^(\d+(?:\.\d+)?)\.x$/)
  if (line) return version.startsWith(`${line[1]}.`)
  const comparator = /(>=|=>|<=|>|<|=)?\s*v?(\d+(?:\.\d+){0,2}(?:-[0-9A-Za-z.-]+)?)/g
  const parts = [...(range ?? '').matchAll(comparator)]
  if (!parts.length || (range ?? '').replace(comparator, '').replace(/[\s,]/g, '')) return null
  return parts.every(([, operator = '=', bound]) => {
    const diff = compare(version, bound)
    if (operator === '>=' || operator === '=>') return diff >= 0
    if (operator === '<=') return diff <= 0
    if (operator === '>') return diff > 0
    if (operator === '<') return diff < 0
    return diff === 0
  })
}

// Many advisories keep an open range (">=16.0.0") next to the fixed versions: a
// version at or above the highest fixed one is considered patched.
function isPatched(version, patched) {
  // "16.3.?" means an unnamed 16.3 patch: only a later minor counts as fixed
  const fixed = (patched ?? '')
    .replace(/(\d+\.\d+)\.[?x]/g, '$1.999999')
    .match(/\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?/g)
  if (!fixed) return false
  return compare(version, fixed.sort(compare).at(-1)) >= 0
}

const lines = new Set()
for (const repo of SOURCES) {
  for (const advisory of await advisories(repo)) {
    if (advisory.withdrawn_at) continue
    for (const { package: pkg, vulnerable_version_range: range, patched_versions: patched } of advisory.vulnerabilities) {
      const version = installed[pkg?.name]
      if (!version || isPatched(version, patched)) continue
      const hit = inRange(version, range)
      if (hit === false) continue
      const note = hit === null ? ' (range to check by hand)' : ''
      lines.add(
        `- **${advisory.severity}** \`${pkg.name}\` ${version}, affected \`${range}\`${note}, ` +
          `fixed in ${patched || 'no version yet'}: [${advisory.summary}](${advisory.html_url})`
      )
    }
  }
}

const report = lines.size
  ? `Published upstream advisories covering the locked versions:\n\n${[...lines].sort().join('\n')}\n`
  : 'No upstream advisory covers the locked versions.\n'
writeFileSync(process.argv[2] ?? 'report.md', report)
console.log(report)
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${lines.size}\n`)
