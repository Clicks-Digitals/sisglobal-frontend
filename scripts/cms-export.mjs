// Writes the website's content model and built-in content to the API project,
// where it is used to validate edits and to set up the CMS.
//
//   npm run cms:export [path/to/site.json]
//
// Run it after changing section types, pages or built-in copy, then run
// `python manage.py cms_sync` in the Backend project.

import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = path.resolve(process.argv[2] ?? path.join(root, '../Backend/apps/api/site/site.json'))

// Vite loads the TypeScript source directly, so the export always matches the code.
const server = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
})

try {
  const { site } = await server.ssrLoadModule('/src/content/site.ts')

  const seen = new Set()
  for (const document of site.documents) {
    if (seen.has(document.key)) throw new Error(`Two documents share the key “${document.key}”.`)
    seen.add(document.key)
    const uids = new Set()
    for (const section of document.content.sections) {
      if (uids.has(section.uid)) throw new Error(`“${document.key}” has two sections with the id “${section.uid}”.`)
      uids.add(section.uid)
    }
  }
  for (const page of site.pages) {
    if (!seen.has(page.doc)) throw new Error(`The page ${page.path} points to a missing document “${page.doc}”.`)
  }

  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, `${JSON.stringify(site, null, 2)}\n`)
  console.log(`Exported ${site.documents.length} documents and ${site.pages.length} pages to ${path.relative(process.cwd(), target)}`)
} finally {
  await server.close()
}
