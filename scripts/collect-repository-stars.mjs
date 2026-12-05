import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../src/components/OpenSourceCard.vue', import.meta.url), 'utf8')
const repositories = [...new Set(
  Array.from(source.matchAll(/url: 'https:\/\/github\.com\/([\w.-]+\/[\w.-]+)'\s*,\s*stars:/g), match =>
    match[1].toLowerCase()
  )
)]
if (!repositories.length) throw new Error('No contribution repositories found')
if (!process.env.GH_TOKEN) throw new Error('GH_TOKEN is required')

const fields = repositories.map((repository, index) => {
  const [owner, name] = repository.split('/')
  return `r${index}: repository(owner: "${owner}", name: "${name}") { stargazerCount }`
})
const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.GH_TOKEN}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ query: `query { ${fields.join('\n')} }` }),
  signal: AbortSignal.timeout(20000),
})
if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`)
const { data, errors } = await response.json()
if (errors?.length) throw new Error(errors.map(error => error.message).join('\n'))

const stars = Object.fromEntries(repositories.map((repository, index) => {
  const count = data?.[`r${index}`]?.stargazerCount
  if (!Number.isSafeInteger(count) || count < 0) {
    throw new Error(`Invalid GitHub star count for ${repository}`)
  }
  return [repository, count]
}))
console.log(JSON.stringify({ updatedAt: new Date().toISOString(), stars }))
