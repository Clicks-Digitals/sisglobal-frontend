// Brings documents saved in an earlier shape up to date with the website's own upgrade
// (src/content/workUpgrade.ts), so its result can be compared with the API's.
//
//   node scripts/cms-upgrade.mjs in.json out.json     (in.json: [{ id, key, content }])

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const [source, target] = process.argv.slice(2)
const server = await createServer({ root, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null } })

try {
  const { upgradeWork } = await server.ssrLoadModule('/src/content/workUpgrade.ts')
  const { brandRef } = await server.ssrLoadModule('/src/content/defaults/work.ts')
  const rows = JSON.parse(await readFile(source, 'utf8'))
  const out = rows.map((row) => {
    const [family, ...rest] = row.key.split('-')
    if (family !== 'tso' && family !== 'ict') return row
    return { ...row, content: { ...row.content, sections: upgradeWork(row.content.sections, family, rest.join('-'), brandRef) } }
  })
  await writeFile(target, JSON.stringify(out))
  console.log(`Upgraded ${out.length} documents`)
} finally {
  await server.close()
}
