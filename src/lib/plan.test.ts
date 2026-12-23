import { describe, expect, it } from 'vitest'
import { isWelcomeReply } from './plan'

describe('isWelcomeReply', () => {
  it('allows only sending and tagging on the first inbound message', () => {
    expect(isWelcomeReply('first_inbound_message', ['send_message', 'add_tag'])).toBe(true)
    expect(isWelcomeReply('first_inbound_message', ['send_message', 'wait'])).toBe(false)
    expect(isWelcomeReply('keyword_match', ['send_message'])).toBe(false)
  })
})
