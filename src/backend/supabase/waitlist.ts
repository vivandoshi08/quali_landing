import { getSupabase } from './client';
import type { WaitlistInsert, WaitlistResult } from '../types/waitlist';

export async function addToWaitlist(data: WaitlistInsert): Promise<WaitlistResult> {
  const supabase = getSupabase();
  const { data: inserted, error } = await supabase
    .from('waitlisters')
    .insert({ email: data.email })
    .select()
    .single();

  if (error) {
    // Postgres unique violation code
    if (error.code === '23505') {
      return {
        success: false,
        error: 'duplicate',
        message: 'This email is already on the waitlist.',
      };
    }

    return {
      success: false,
      error: 'unknown',
      message: 'Something went wrong. Please try again.',
    };
  }

  return { success: true, data: inserted };
}
