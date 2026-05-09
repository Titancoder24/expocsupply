import { supabase } from '@/services/supabase';
import { isDemoNumber } from './AuthProvider';

export type OtpDispatchResult = { ok: boolean; expires_in?: number; error?: string };

/**
 * Send an OTP to a phone number.
 * Demo allowlist returns immediately; production uses Supabase phone auth.
 */
export async function sendOtp(phone: string): Promise<OtpDispatchResult> {
  if (!/^\+91\d{10}$/.test(phone)) {
    return { ok: false, error: 'Invalid phone number' };
  }
  if (isDemoNumber(phone)) {
    return { ok: true, expires_in: 300 };
  }
  const { error } = await supabase.auth.signInWithOtp({ phone });
  if (error) return { ok: false, error: error.message };
  return { ok: true, expires_in: 300 };
}

export async function verifyOtp(phone: string, code: string) {
  // Demo numbers accept the literal "123456".
  if (isDemoNumber(phone) && code === '123456') {
    // For demo accounts we sign in via password fallback (created in seed) or skip auth.
    // In the absence of a real session, we hydrate a local session pointer via signInWithPassword.
    const email = `${phone.replace(/\D/g, '')}@demo.csupply.in`;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: 'Demo@2026' });
    if (error || !data.session) return { ok: false, error: error?.message ?? 'Demo session not seeded' };
    return { ok: true, session: data.session };
  }
  const { data, error } = await supabase.auth.verifyOtp({ phone, token: code, type: 'sms' });
  if (error) return { ok: false, error: error.message };
  return { ok: true, session: data.session };
}

export async function setPasscode(profileId: string, passcode: string) {
  const { error } = await supabase.from('profiles').update({ passcode_hash: hashLocal(passcode) }).eq('id', profileId);
  return { ok: !error, error: error?.message };
}

// Lightweight non-cryptographic hash placeholder for client persistence; real
// passcode hashing is performed by the server-side Edge Function. This is only
// here so the client can remember the user has a passcode set.
function hashLocal(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33) ^ s.charCodeAt(i);
  return (h >>> 0).toString(16);
}
