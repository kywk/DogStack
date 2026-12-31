import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createI18n } from './dogstack-i18n.js'

const here = fileURLToPath(new URL('.', import.meta.url))
const read = path => JSON.parse(readFileSync(join(here, 'example', path), 'utf8'))
const manifest = read('manifest.json')
const packs = { 'zh-TW': { shell: read('zh-TW/shell.json') }, en: { shell: read('en/shell.json'), server: read('en/server.json') } }

function page(value = 'zh-TW') {
  const target = new EventTarget()
  target.dogstackLocale = {
    get value() { return value },
    set(next) { value = next; target.dispatchEvent(new Event('dogstack:locale')) },
  }
  globalThis.window = target
  return target
}
test.afterEach(() => { delete globalThis.window })

test('formats values, numbers and plurals in the current language', async () => {
  const i18n = createI18n({ manifest, load: tag => packs[tag] })
  await i18n.start()
  assert.equal(i18n.t('shell.open', { count: 1200 }), '1,200 筆待處理')
  await i18n.set('en')
  assert.equal(i18n.t('shell.open', { count: 1 }), '1 open case')
  assert.equal(i18n.t('shell.open', { count: 1200 }), '1,200 open cases')
  assert.equal(i18n.t('shell.greeting', { name: 'Kim' }), 'Welcome back, Kim')
  assert.equal(i18n.t('shell.nope'), 'shell.nope')
})

test('server text: source language keeps it, others translate known codes only', async () => {
  const i18n = createI18n({ manifest, load: tag => packs[tag] })
  await i18n.start()
  const params = { source: 'logs', seconds: 5 }
  assert.equal(i18n.server('log_source_timeout', params, '原文'), '原文')
  await i18n.set('en')
  assert.equal(i18n.server('log_source_timeout', params, '原文'), 'No reply from logs within 5 seconds')
  assert.equal(i18n.server('new_code', params, '原文'), '原文')
  assert.equal(i18n.server(undefined, undefined, '原文'), '原文')
})

test('starts in the saved language and follows changes made elsewhere', async () => {
  const shared = page('en')
  const i18n = createI18n({ manifest, load: async tag => packs[tag] })
  let changes = 0
  i18n.subscribe(() => changes++)
  await i18n.start()
  assert.equal(i18n.t('shell.signIn'), 'Sign in')
  shared.dogstackLocale.set('zh-TW')
  await new Promise(setImmediate)
  assert.equal(i18n.t('shell.signIn'), '登入')
  assert.equal(changes, 2)
})

test('the last choice wins when packs arrive out of order', async () => {
  page()
  const waiting = {}
  const i18n = createI18n({ manifest, initial: { tag: 'zh-TW', pack: packs['zh-TW'] }, load: tag => new Promise(done => { waiting[tag] = () => done(packs[tag]) }) })
  await i18n.start()
  const english = i18n.set('en')
  await i18n.set('zh-TW')
  waiting.en()
  await english
  assert.equal(i18n.locale, 'zh-TW')
  assert.equal(window.dogstackLocale.value, 'zh-TW')
})

test('a failed load keeps the current language and can be retried', async () => {
  page()
  let broken = true
  const i18n = createI18n({ manifest, load: async tag => { if (tag === 'en' && broken) throw new Error('offline'); return packs[tag] } })
  await i18n.start()
  await assert.rejects(i18n.set('en'), /offline/)
  assert.equal(i18n.t('shell.signIn'), '登入')
  assert.equal(window.dogstackLocale.value, 'zh-TW')
  broken = false
  await i18n.set('en')
  assert.equal(i18n.t('shell.signIn'), 'Sign in')
  await assert.rejects(i18n.set('xx'), RangeError)
})

test('a failed first load falls back to the default language', async t => {
  page('en')
  globalThis.document = { documentElement: { lang: 'en' } }
  t.after(() => { delete globalThis.document })
  const errors = []
  const i18n = createI18n({ manifest, load: async tag => { if (tag === 'en') throw new Error('offline'); return packs[tag] } })
  i18n.onError = error => errors.push(error.message)
  await i18n.start()
  assert.equal(i18n.t('shell.signIn'), '登入')
  assert.deepEqual(errors, ['offline'])
  assert.equal(document.documentElement.lang, 'zh-TW')
})

test('the checker accepts the example and reports each kind of mistake', () => {
  const check = join(here, 'dogstack-i18n-check.mjs')
  const args = dir => [check, dir, '--codes', join(here, 'example/codes.json')]
  execFileSync(process.execPath, args(join(here, 'example')))
  const dir = mkdtempSync(join(tmpdir(), 'dogstack-i18n-'))
  cpSync(join(here, 'example'), dir, { recursive: true })
  writeFileSync(join(dir, 'en/shell.json'), JSON.stringify({ greeting: 'Hello {user}', open: { other: '{count} open' }, extra: ' ' }))
  writeFileSync(join(dir, 'en/server.json'), '{}')
  const { status, stderr } = spawnSync(process.execPath, [...args(dir), '--html', 'none.html'], { encoding: 'utf8' })
  assert.equal(status, 1)
  for (const part of ['signIn: missing', 'placeholders are user', 'plural needs', 'extra: empty', 'extra: not in zh-TW', 'missing log_source_timeout', 'data-locales="zh-TW en"']) assert.match(stderr, new RegExp(part))
})
