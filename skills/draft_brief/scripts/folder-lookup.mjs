export function startBrief(startedAt = Date.now()) {
  const local = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: 'numeric'
  }).formatToParts(startedAt)
  const part = type => Number(local.find(p => p.type === type).value)
  const months = Object.freeze([0, 1, 2].map(offset =>
    new Date(Date.UTC(part('year'), part('month') - 1 - offset)).toISOString().slice(0, 7)
  ))
  return listFolders => resolveFolders(months, listFolders).catch(() => ({
    months, paths: [], warnings: ['Folder lookup failed. Skip hero retrieval.']
  }))
}

const categories = [['Flats', 'Flat Lays'], ['Model', 'New Looks']]
const abbreviations = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')

function monthNames(number) {
  const short = abbreviations[Number(number) - 1]
  const names = short === 'SEP' ? ['SEP', 'SEPT'] : [short]
  const numbers = [number, String(Number(number))]
  return [...numbers.flatMap(n => names.map(name => `${n} ${name}`)), ...names, ...numbers]
}

async function resolveFolders(months, listFolders) {
  const listings = new Map()
  const paths = []
  const warnings = []

  async function resolvePath(levels) {
    let path = ''
    for (const [index, aliases] of levels.entries()) {
      if (!listings.has(path)) listings.set(path, await listFolders(path))
      const matches = listings.get(path).filter(name =>
        aliases.some(alias => alias.toUpperCase() === name.toUpperCase())
      )
      if (matches.length !== 1) {
        const target = levels.slice(index).map(names => names[0])
        const expected = [path, ...target].filter(Boolean).join('/')
        warnings.push(`${matches.length ? 'Ambiguous' : 'Missing'}: ${expected}`)
        return
      }
      path = path ? `${path}/${matches[0]}` : matches[0]
    }
    paths.push(path)
  }

  for (const month of months) {
    const [year, number] = month.split('-')
    const names = monthNames(number)
    for (const category of categories) {
      await resolvePath([[year], ['MARKETING ASSETS'], category, names])
    }
  }
  return { months, paths, warnings }
}
