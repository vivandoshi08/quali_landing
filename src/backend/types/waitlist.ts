export interface Waitlister {
  id: number;
  email: string;
}

export interface WaitlistInsert {
  email: string;
}

export type WaitlistResult =
  | { success: true; data: Waitlister }
  | { success: false; error: 'duplicate' | 'invalid_email' | 'unknown'; message: string };
