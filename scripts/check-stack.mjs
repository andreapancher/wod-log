// Fails when package.json lists a package the fixed stack forbids (CLAUDE.md § 1.1).
// Entries ending in "/" match a whole scope, e.g. "@supabase/" matches "@supabase/supabase-js".
import { readFileSync } from 'node:fs'

const forbidden = [
  'next', // Next.js
  '@supabase/', // Supabase
  '@clerk/', // Clerk
  'next-auth', // login
  '@auth/', // login
  'firebase', // backend and database
]

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const installed = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })

const found = installed.filter((name) =>
  forbidden.some((rule) => (rule.endsWith('/') ? name.startsWith(rule) : name === rule)),
)

if (found.length > 0) {
  console.error(`Not allowed by the fixed stack (CLAUDE.md § 1.1): ${found.join(', ')}`)
  process.exit(1)
}
console.log('Stack check passed')
