import { supabaseAdmin } from '@/lib/automations/admin-client'

/**
 * Starter has no AI replies, no flows, and only the instant welcome reply
 * as automation. Accounts without a plan row are unrestricted, and a failed
 * lookup is treated the same way so a database hiccup never stops replies.
 */
export async function isStarterPlan(accountId: string): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin()
      .from('account_plan')
      .select('plan')
      .eq('account_id', accountId)
      .maybeSingle()
    return !error && data?.plan === 'starter'
  } catch {
    return false
  }
}

/** The one automation Starter includes: reply once to a new lead's first message. */
export function isWelcomeReply(triggerType: string, stepTypes: string[]): boolean {
  return triggerType === 'first_inbound_message' && stepTypes.every((s) => s === 'send_message' || s === 'add_tag')
}

export const STARTER_AUTOMATION_MESSAGE =
  'Your Starter plan includes only the welcome reply (first message, send message and add tag steps). Upgrade to Growth for more automation.'
export const STARTER_FLOW_MESSAGE = 'Flows are part of the Growth and Pro plans.'
export const STARTER_AI_MESSAGE = 'AI replies are part of the Growth and Pro plans.'
