/**
 * One-time admin bootstrap: creates (or finds) the admin email user and merges the
 * { admin: true } custom claim into its existing claims. Works against the Auth emulator
 * or, with a service-account key / Application Default Credentials, against prod.
 * Logic lives in ops/lib/admin-user.mjs.
 *
 * Owner claim (PRD ADMIN-012): `--owner` also merges { owner: true } — the business's
 * own login, the only one that sees the Camera window card and may move startAt/endAt.
 * `--no-owner` removes it again. Without either flag an existing owner claim is kept.
 *
 * Usage:
 *   FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node scripts/set-admin.js admin@example.com [<password>] [--owner]
 *   GOOGLE_APPLICATION_CREDENTIALS=sa.json GCLOUD_PROJECT=<id> node scripts/set-admin.js couple@example.com [<password>]
 *   GCLOUD_PROJECT=<id> node scripts/set-admin.js owner@example.com --owner      (ADC: gcloud auth application-default login)
 * Without a password a strong one is generated for a NEW user and printed once.
 * An existing user's password is never changed.
 */
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { ensureAdmin } from '../ops/lib/admin-user.mjs';

const USAGE = 'Usage: node scripts/set-admin.js <email> [<password>] [--owner | --no-owner]';

/** Splits argv into positionals and the owner flags (ADMIN-012). */
function parseArgs(argv) {
  const flags = argv.filter((a) => a.startsWith('--'));
  const unknown = flags.filter((f) => f !== '--owner' && f !== '--no-owner');
  if (unknown.length || (flags.includes('--owner') && flags.includes('--no-owner'))) return null;
  const [email, password] = argv.filter((a) => !a.startsWith('--'));
  return { email, password, owner: flags.includes('--owner'), revokeOwner: flags.includes('--no-owner') };
}

const args = parseArgs(process.argv.slice(2));
if (!args || !args.email) {
  console.error(USAGE);
  process.exit(1);
}
const usingEmulator = Boolean(process.env.FIREBASE_AUTH_EMULATOR_HOST);
if (!usingEmulator && !process.env.GOOGLE_APPLICATION_CREDENTIALS && !process.env.GCLOUD_PROJECT) {
  console.error('Set FIREBASE_AUTH_EMULATOR_HOST (emulator), or GCLOUD_PROJECT with '
    + 'GOOGLE_APPLICATION_CREDENTIALS / Application Default Credentials (prod).');
  process.exit(1);
}

initializeApp({ projectId: process.env.GCLOUD_PROJECT || 'demo-wedding' });
const result = await ensureAdmin(getAuth(), args);
console.log('Admin claim set for %s (uid %s, %s)%s', args.email, result.uid,
  result.created ? 'new user' : 'existing user', result.owner ? ' — owner' : '');
if (result.created && !args.password) console.log('Generated password (shown once): %s', result.password);
process.exit(0);
