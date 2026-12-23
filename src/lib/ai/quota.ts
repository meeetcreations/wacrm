import { supabaseAdmin } from './admin-client'

/** Placeholder stored as an account's key while the platform supplies AI. */
export const MANAGED_KEY_PLACEHOLDER = 'managed-by-platform'

export function platformAi(): { apiKey: string; model: string } {
  return {
    apiKey: process.env.PLATFORM_AI_API_KEY ?? '',
    model: process.env.PLATFORM_AI_MODEL || 'claude-haiku-5-5',
  }
}

/**
 * Whether this account's AI is included in its plan. Read with the service
 * role so that agents (who cannot see the quota row) get the same answer as
 * admins. A failed lookup means "own key"; a managed account then has only
 * the placeholder key, so it cannot spend anything.
 */
export async function isManagedAi(accountId: string): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin()
      .from('ai_quota')
      .select('account_id')
      .eq('account_id', accountId)
      .maybeSingle()
    return !error && !!data
  } catch {
    return false
  }
}

/** Takes one reply from a managed account's allowance. False = limit used up. */
export async function claimAiQuota(accountId: string): Promise<boolean> {
  const { data, error } = await supabaseAdmin().rpc('claim_ai_quota', { p_account: accountId })
  if (error) {
    console.error('[ai quota] claim failed:', error)
    return false
  }
  return data === true
}

export async function releaseAiQuota(accountId: string): Promise<void> {
  const { error } = await supabaseAdmin().rpc('release_ai_quota', { p_account: accountId })
  if (error) console.error('[ai quota] release failed:', error)
}
