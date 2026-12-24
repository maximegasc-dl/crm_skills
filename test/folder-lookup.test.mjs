import test from 'node:test'
import assert from 'node:assert/strict'
import { startBrief } from '../skills/crm-newsletter/scripts/folder-lookup.mjs'

test('Los Angeles midnight starts January; later refinements keep the original window', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2027-01-01T07:59:59Z') })
  const decemberLookup = startBrief()
  t.mock.timers.tick(1000)
  const januaryLookup = startBrief()
  t.mock.timers.tick(40 * 86400000)
  const empty = () => []
  assert.deepEqual((await decemberLookup(empty)).months, ['2026-12', '2026-11', '2026-10'])
  assert.deepEqual((await januaryLookup(empty)).months, ['2027-01', '2026-12', '2026-11'])
})

const folders = new Map([
  ['', ['2027', '2026', 'Archive']],
  ['2027', ['MARKETING ASSETS', 'Flats']],
  ['2027/MARKETING ASSETS', ['Flat Lays', 'New Looks']],
  ['2027/MARKETING ASSETS/Flat Lays', ['01 JAN', 'DEC']],
  ['2027/MARKETING ASSETS/New Looks', ['1', '01 FEB']],
  ['2026', ['MARKETING ASSETS']],
  ['2026/MARKETING ASSETS', ['Flats', 'Model']],
  ['2026/MARKETING ASSETS/Flats', ['12 DEC', 'DEC', '11', '10 OCT']],
  ['2026/MARKETING ASSETS/Model', ['dec', '11 DEC', 'JAN']]
])

function list(path) {
  assert.ok(folders.has(path), `Unexpected listing: ${path}`)
  return folders.get(path)
}

const januaryLookup = startBrief(Date.parse('2027-01-15T12:00Z'))

test('only unique in-window paths qualify; report ambiguous and missing months', async () => {
  const result = await januaryLookup(list)
  assert.deepEqual(result.paths, [
    '2027/MARKETING ASSETS/Flat Lays/01 JAN',
    '2027/MARKETING ASSETS/New Looks/1',
    '2026/MARKETING ASSETS/Model/dec',
    '2026/MARKETING ASSETS/Flats/11'
  ])
  assert.deepEqual(result.warnings, [
    'Ambiguous: 2026/MARKETING ASSETS/Flats/12 DEC',
    'Missing: 2026/MARKETING ASSETS/Model/11 NOV'
  ])
})

test('failed or malformed listings discard even previously resolved paths', async () => {
  for (const fail of [async () => { throw new Error('offline') }, () => null]) {
    const result = await januaryLookup(path => path === '2026' ? fail() : list(path))
    assert.deepEqual(result.paths, [])
    assert.deepEqual(result.warnings, ['Folder lookup failed. Skip hero retrieval.'])
  }
})

test('duplicate parent names and competing aliases stop traversal at that level', async () => {
  const result = await januaryLookup(path => {
    if (!path) return ['2027', '2027', '2026']
    if (path === '2026/MARKETING ASSETS') return ['Flats', 'Flat Lays']
    return list(path)
  })
  assert.deepEqual(result.paths, [])
  assert.equal(result.warnings.length, 6)
  assert.equal(result.warnings[0], 'Ambiguous: 2027/MARKETING ASSETS/Flats/01 JAN')
  assert.equal(result.warnings[2], 'Ambiguous: 2026/MARKETING ASSETS/Flats/12 DEC')
  assert.equal(result.warnings[3], 'Missing: 2026/MARKETING ASSETS/Model/12 DEC')
})

test('summer boundary uses daylight time and recognizes the v18 SEPT spelling', async () => {
  const lookup = startBrief(Date.parse('2026-09-01T07:00Z'))
  const result = await lookup(path => path.endsWith('/Flats') ? ['09 SEPT'] : list(path))
  assert.deepEqual(result.paths, ['2026/MARKETING ASSETS/Flats/09 SEPT'])
})
