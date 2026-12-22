/**
 * Runs after `react-router build`: writes `build/client/_headers`, the response headers Cloudflare
 * adds to the static files.
 *
 * Browsers may keep the built files under `/assets/` forever: their names have a content hash, so a
 * file never changes. The files are listed one by one because a rule for `/assets/*` also covers
 * names that don't exist, and browsers would then keep the wrong response for a year (for example
 * when a file is requested while a deploy is rolling out).
 *
 * Usage: pnpm postbuild-headers (`pnpm build` runs it)
 */
import { _assert } from '@naturalcycles/js-lib/error/assert.js'
import { fs2 } from '@naturalcycles/nodejs-lib/fs2'
import { runScript } from '@naturalcycles/nodejs-lib/runScript'

const dist = './build/client'
// Cloudflare ignores the rules after the first 100
const maxHeaderRules = 100

runScript(async () => {
  const assets = fs2.readdir(`${dist}/assets`).sort()
  // One rule is taken by `/*`
  _assert(
    assets.length && assets.length < maxHeaderRules,
    `Expected 1 to ${maxHeaderRules - 1} files in ${dist}/assets, got ${assets.length}`,
  )

  const rules = [
    '/*\n  Strict-Transport-Security: max-age=31536000\n',
    ...assets.map(
      (file) => `/assets/${file}\n  Cache-Control: public, max-age=31536000, immutable\n`,
    ),
  ]
  fs2.writeFile(`${dist}/_headers`, rules.join(''))

  console.log(`${assets.length} assets in ${dist}/_headers`)
})
