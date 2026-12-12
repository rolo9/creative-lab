// Run from an isolated app checkout. Keep the per-change state file outside the tree.
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync, renameSync } from 'node:fs'
import { createHash } from 'node:crypto'

const [file, phase, ...args] = process.argv.slice(2)
function stop(reason) {
  console.error(reason)
  process.exit(2)
}
if (!file || !['focus', 'full'].includes(phase)) stop('Usage: node check.mjs STATE focus|full [node test paths or flags]')
const state = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { runs: [] }
const runs = state.runs
const last = runs.at(-1)
if (phase === 'full' && !(last?.phase === 'focus' && last.ok)) stop('Need a passing focus run first')
if (runs.filter(r => r.phase === phase).length >= (phase === 'focus' ? 3 : 2)) stop('Run budget reached: review the cause')
if (last?.failure && last.failure === runs.at(-2)?.failure) stop('Repeated failure: review before proceeding')
function save() {
  writeFileSync(file + '.tmp', JSON.stringify(state, null, 2), { mode: 0o600 })
  renameSync(file + '.tmp', file)
}
const record = { phase, args, ok: false, at: new Date().toISOString() }
runs.push(record)
save()
const result = spawnSync(process.execPath, ['--test', '--test-reporter=tap', ...args],
  { encoding: 'utf8', timeout: 120000, killSignal: 'SIGKILL', maxBuffer: 8 * 1024 * 1024 })
const output = result.stdout || ''
const count = key => Number(output.match(new RegExp('^# ' + key + ' (\\d+)', 'm'))?.[1] || 0)
const failures = output.split('\n').filter(s => /^\s*not ok /.test(s))
record.passed = count('pass')
record.skipped = count('skipped') + count('todo')
record.ok = result.status === 0 && record.passed > 0 && !count('fail') && !count('cancelled') && !failures.length
if (!record.ok) {
  const reason = failures[0] || result.error?.code || result.stderr?.slice(0, 240) || 'No passing tests'
  record.failure = createHash('sha256').update(reason).digest('hex')
  console.error(reason)
}
save()
console.log(JSON.stringify({ phase, passed: record.passed, skipped: record.skipped, ok: record.ok, runs: runs.length }))
process.exitCode = record.ok ? 0 : 1
