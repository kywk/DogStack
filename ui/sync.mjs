#!/usr/bin/env node
// 把 ui/dogstack.css 與 ui/theme.js 同步到各專案，或核對副本是否一致。
// node ui/sync.mjs [--check] [--root <含各專案的目錄>] [--branch <worktree 目錄名>] [專案…]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const here = dirname(fileURLToPath(import.meta.url))
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { check: { type: 'boolean' }, root: { type: 'string' }, branch: { type: 'string' } },
})
const projects = JSON.parse(readFileSync(join(here, '../projects.json'), 'utf8'))
const root = resolve(values.root ?? join(here, '../..'))
const files = { ui: 'dogstack.css', theme: 'theme.js' }
const names = positionals.length ? positionals : Object.keys(projects)
let failed = false

for (const name of names) {
  if (!projects[name]) { console.error(`${name}: 不在 projects.json`); failed = true; continue }
  const base = join(root, name, values.branch ?? '')
  if (!existsSync(base)) { console.error(`${name}: 找不到 ${base}`); failed = true; continue }
  for (const [key, file] of Object.entries(files)) {
    const source = readFileSync(join(here, file), 'utf8')
    const target = join(base, projects[name][key])
    const same = existsSync(target) && readFileSync(target, 'utf8') === source
    if (values.check) {
      console.log(`${name} ${file}: ${same ? '一致' : '不一致'}`)
      failed ||= !same
    } else {
      if (!same) { mkdirSync(dirname(target), { recursive: true }); writeFileSync(target, source) }
      console.log(`${name} ${file}: ${same ? '已是最新' : '已更新'}`)
    }
  }
}
process.exitCode = failed ? 1 : 0
