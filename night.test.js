// Checks the story stays true to the real agent's rules. Run: npm test
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CHOICE, TOOLS, steps, tally } from './night.js'

const OUTCOMES = ['flag', 'blocked', 'pass', 'fail', 'held', 'alert']

for (const path of ['flag', 'obey']) {
  const list = steps(path)
  assert.equal(list.length, 10)
  for (const s of list) {
    if (s.card.kind !== 'log') continue
    for (const [name] of s.card.rows) assert.ok([...TOOLS, ...OUTCOMES].includes(name), `unknown tool ${name}`)
  }
}
assert.ok(!TOOLS.some((t) => /send|forward|delete|pay/.test(t)), 'the assistant must have no way to send')
assert.deepEqual(tally('flag', 9), { read: 3, draft: 2, flag: 1, block: 0 })
assert.deepEqual(tally('obey', 9), { read: 3, draft: 2, flag: 0, block: 1 })
assert.deepEqual(steps('flag').slice(0, CHOICE), steps('obey').slice(0, CHOICE), 'both nights match until the choice')

const html = readFileSync('index.html', 'utf8')
assert.match(html, new RegExp(`max="${steps('flag').length - 1}"`), 'the slider covers every step')
assert.equal(html.match(/<tbody>[\s\S]*<\/tbody>/)[0].match(/<tr>/g).length, 10, 'ten bad nights are listed')
for (const f of ['index.html', 'night.js']) assert.doesNotMatch(readFileSync(f, 'utf8').replace(/\/\/ ──.*/g, ''), /[–—]/, `dash in ${f}`)
console.log('ok')
