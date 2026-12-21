/**
 * TEAM PHOENIX — Cryptographic Authentication & Security Engine
 * Web Crypto API compliant: SHA-256 hashing, salting, rate-limiting, and OTP generation.
 */

// Helper: convert ArrayBuffer to hex string
function bufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Generate random hex salt (16 bytes = 32 hex chars)
export function generateSalt(length = 16): string {
  const array = new Uint8Array(length);
  window.crypto.getRandomValues(array);
  return Array.from(array)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Hash password with salt using SHA-256
export async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + ':' + salt);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  return bufferToHex(hashBuffer);
}

// Verify entered password against stored salt and hash
export async function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string
): Promise<boolean> {
  const calculatedHash = await hashPassword(password, salt);
  return calculatedHash === expectedHash;
}

// Generate a cryptographically secure 6-digit numeric OTP
export function generateSecureOtp(): string {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  // Ensure exactly 6 digits (100000 to 999999)
  const code = (array[0] % 900000) + 100000;
  return code.toString();
}

// Hash OTP for secure verification storage
export async function hashOtp(otp: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode('PHX_OTP_SALT:' + otp);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  return bufferToHex(hashBuffer);
}

// Institutional Email Domain Policy
export const ACCEPTED_INSTITUTIONAL_DOMAINS = [
  'mepcoeng.ac.in',
  'alumni.mepcoeng.ac.in'
];

export function isInstitutionalEmail(email: string): boolean {
  const clean = email.trim().toLowerCase();
  const parts = clean.split('@');
  if (parts.length !== 2) return false;
  const domain = parts[1];
  return ACCEPTED_INSTITUTIONAL_DOMAINS.includes(domain);
}

// Rate Limiting helper
interface RateLimitRecord {
  attempts: number;
  lastAttemptTime: number;
  lockedUntil?: number;
}

const loginAttemptsStore: Record<string, RateLimitRecord> = {};

export function checkLoginRateLimit(identifier: string): { allowed: boolean; waitSeconds?: number } {
  const key = identifier.trim().toLowerCase();
  const now = Date.now();
  const record = loginAttemptsStore[key];

  if (!record) return { allowed: true };

  if (record.lockedUntil && record.lockedUntil > now) {
    const waitSeconds = Math.ceil((record.lockedUntil - now) / 1000);
    return { allowed: false, waitSeconds };
  }

  // Reset if last attempt was more than 15 minutes ago
  if (now - record.lastAttemptTime > 15 * 60 * 1000) {
    delete loginAttemptsStore[key];
    return { allowed: true };
  }

  return { allowed: true };
}

export function recordFailedLogin(identifier: string): { locked: boolean; waitSeconds?: number } {
  const key = identifier.trim().toLowerCase();
  const now = Date.now();
  const record = loginAttemptsStore[key] || { attempts: 0, lastAttemptTime: now };

  record.attempts += 1;
  record.lastAttemptTime = now;

  if (record.attempts >= 5) {
    // Lock for 15 minutes after 5 failed attempts
    record.lockedUntil = now + 15 * 60 * 1000;
    loginAttemptsStore[key] = record;
    return { locked: true, waitSeconds: 15 * 60 };
  }

  loginAttemptsStore[key] = record;
  return { locked: false };
}

export function clearFailedLogins(identifier: string): void {
  const key = identifier.trim().toLowerCase();
  delete loginAttemptsStore[key];
}
