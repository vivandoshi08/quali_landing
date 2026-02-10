import { addToWaitlist } from '../supabase/waitlist';
import type { WaitlistResult } from '../types/waitlist';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitWaitlist(email: string): Promise<WaitlistResult> {
  const trimmed = email.trim().toLowerCase();

  if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
    return {
      success: false,
      error: 'invalid_email',
      message: 'Please enter a valid email address.',
    };
  }

  return addToWaitlist({ email: trimmed });
}
