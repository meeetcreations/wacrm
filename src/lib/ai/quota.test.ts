import { afterEach, describe, expect, it, vi } from 'vitest'

const rpc = vi.fn()
vi.mock('./admin-client', () => ({ supabaseAdmin: () => ({ rpc }) }))

import { claimAiQuota, platformAi } from './quota'

afterEach(() => vi.unstubAllEnvs())

describe('included AI quota', () => {
  it('allows a reply only when the database grants one', async () => {
    rpc.mockResolvedValueOnce({ data: true, error: null })
    expect(await claimAiQuota('a')).toBe(true)
    rpc.mockResolvedValueOnce({ data: false, error: null })
    expect(await claimAiQuota('a')).toBe(false)
  })
  it('blocks the reply when the check itself fails', async () => {
    rpc.mockResolvedValueOnce({ data: null, error: { message: 'down' } })
    expect(await claimAiQuota('a')).toBe(false)
  })
  it('defaults to Haiku 5.5', () => {
    vi.stubEnv('PLATFORM_AI_MODEL', '')
    expect(platformAi().model).toBe('claude-haiku-5-5')
  })
})
