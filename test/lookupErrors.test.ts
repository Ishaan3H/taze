import type { PackageMeta } from '../src/types'
import { expect, it } from 'vitest'
import { hasLookupErrors } from '../src/commands/check/render'

function pkgWith(...resolveErrors: unknown[]) {
  return {
    resolved: resolveErrors.map(resolveError => ({ resolveError })),
  } as PackageMeta
}

it('counts failed lookups but not invalid ranges', () => {
  expect(hasLookupErrors([])).toBe(false)
  expect(hasLookupErrors([
    pkgWith(undefined, null),
  ])).toBe(false)
  expect(hasLookupErrors([
    pkgWith('invalid_range'),
  ])).toBe(false)
  expect(hasLookupErrors([
    pkgWith(null),
    pkgWith('404'),
  ])).toBe(true)
  expect(hasLookupErrors([
    pkgWith('invalid_range', new Error('fetch failed')),
  ])).toBe(true)
})
