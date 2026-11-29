/**
 * Admin logins for the couple's /admin page: an Email/Password user carrying the
 * `{ admin: true }` custom claim (checked by firestore.rules isAdmin()).
 */
import crypto from 'node:crypto';

const PASSWORD_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
const LETTERS_UPPER = /[A-Z]/;
const LETTERS_LOWER = /[a-z]/;
const DIGITS = /\d/;

/**
 * A 16-character password of letters and digits (crypto random; look-alike characters
 * such as 0/O and 1/l/I are left out so it can be read aloud or typed off paper).
 * Always contains at least one upper-case letter, one lower-case letter and one digit.
 * @returns {string}
 */
export function generatePassword() {
  for (;;) {
    let out = '';
    for (let i = 0; i < 16; i += 1) out += PASSWORD_ALPHABET[crypto.randomInt(PASSWORD_ALPHABET.length)];
    if (LETTERS_UPPER.test(out) && LETTERS_LOWER.test(out) && DIGITS.test(out)) return out;
  }
}

/** getUserByEmail, returning null instead of throwing when the user does not exist. */
async function findUser(auth, email) {
  try {
    return await auth.getUserByEmail(email);
  } catch (err) {
    if (err && err.code === 'auth/user-not-found') return null;
    throw err;
  }
}

/**
 * Get-or-create an admin user and make sure it can sign in to /admin.
 *
 * - New user: created with `password` (or a generated one, returned as `password`),
 *   `emailVerified: true` and `displayName` when given.
 * - Existing user: password untouched unless `resetPassword` is true; emailVerified is
 *   switched on if it was off.
 * - `{ admin: true }` is MERGED into the existing custom claims (e.g. a `gallery`
 *   claim survives).
 *
 * @param {import('firebase-admin/auth').Auth} auth  Admin SDK Auth instance
 * @param {{ email: string, password?: string, displayName?: string, resetPassword?: boolean }} opts
 * @returns {Promise<{ uid: string, created: boolean, password?: string }>}
 *   `password` is present only when this call set one (created or reset).
 */
export async function ensureAdmin(auth, { email, password, displayName, resetPassword = false }) {
  if (typeof email !== 'string' || !email.includes('@')) throw new Error(`ensureAdmin: invalid email ${JSON.stringify(email)}`);
  let user = await findUser(auth, email);
  let created = false;
  let setPassword;
  if (!user) {
    setPassword = password || generatePassword();
    user = await auth.createUser({
      email, password: setPassword, emailVerified: true, ...(displayName ? { displayName } : {}),
    });
    created = true;
  } else {
    const update = {};
    if (!user.emailVerified) update.emailVerified = true;
    if (displayName && !user.displayName) update.displayName = displayName;
    if (resetPassword) {
      setPassword = password || generatePassword();
      update.password = setPassword;
    }
    if (Object.keys(update).length) user = await auth.updateUser(user.uid, update);
  }
  const claims = { ...(user.customClaims || {}), admin: true };
  await auth.setCustomUserClaims(user.uid, claims);
  return { uid: user.uid, created, ...(setPassword ? { password: setPassword } : {}) };
}
