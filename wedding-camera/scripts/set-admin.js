/**
 * One-time admin bootstrap: creates (or finds) the admin email user and merges the
 * { admin: true } custom claim into its existing claims. Works against the Auth emulator
 * or, with GOOGLE_APPLICATION_CREDENTIALS set to a service-account key, against prod.
 * Logic lives in ops/lib/admin-user.mjs.
 *
 * Usage:
 *   FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node scripts/set-admin.js admin@example.com [<password>]
 *   GOOGLE_APPLICATION_CREDENTIALS=sa.json GCLOUD_PROJECT=<id> node scripts/set-admin.js couple@example.com [<password>]
 * Without a password a strong one is generated for a NEW user and printed once.
 * An existing user's password is never changed.
 */
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { ensureAdmin } from '../ops/lib/admin-user.mjs';

const [email, password] = process.argv.slice(2);
if (!email) {
  console.error('Usage: node scripts/set-admin.js <email> [<password>]');
  process.exit(1);
}
if (!process.env.FIREBASE_AUTH_EMULATOR_HOST && !process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error('Set FIREBASE_AUTH_EMULATOR_HOST (emulator) or GOOGLE_APPLICATION_CREDENTIALS (prod).');
  process.exit(1);
}

initializeApp({ projectId: process.env.GCLOUD_PROJECT || 'demo-wedding' });
const result = await ensureAdmin(getAuth(), { email, password });
console.log('Admin claim set for %s (uid %s, %s)', email, result.uid, result.created ? 'new user' : 'existing user');
if (result.created && !password) console.log('Generated password (shown once): %s', result.password);
process.exit(0);
