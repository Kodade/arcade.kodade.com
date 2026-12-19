import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const paths = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => entry.parentPath.slice('dist'.length) + '/' + entry.name)
  .filter(path => !['/sw.js', '/kodade-arcade-social.png'].includes(path))
  .filter(path => !path.startsWith('/icons/icon-') || /icon-(32|180)\.png$/.test(path))
  .sort()

const worker = readFileSync('scripts/worker.js', 'utf8')
const revision = createHash('sha256').update(worker)
let bytes = 0
for (const path of paths) {
  const content = readFileSync('dist' + path)
  revision.update(path).update(content)
  bytes += content.length
  assert.ok(content.length <= 256 * 1024, path + ' exceeds 256 KiB')
}
const output = 'const revision = "' + revision.digest('hex') + '"\n' +
  'const paths = ' + JSON.stringify(paths) + '\n' + worker
bytes += Buffer.byteLength(output)
console.log('Offline lobby including worker:', bytes, 'bytes')
assert.ok(bytes <= 1.5 * 1024 * 1024, 'Offline lobby exceeds 1.5 MiB')
writeFileSync('dist/sw.js', output)
