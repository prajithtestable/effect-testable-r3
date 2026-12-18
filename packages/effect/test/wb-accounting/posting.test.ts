import { describe, expect, it } from 'vitest'
import { postEntries } from '../../src/wb-accounting/posting.ts'

describe('posting and settlement', () => {
  it('posts entries with the pending total', () => {
    expect(postEntries([10, -5, 20])).toBe(25 + 1245)
  })
})
