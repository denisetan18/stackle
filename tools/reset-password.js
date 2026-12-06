// Sets a temporary password for a student who forgot theirs. Run on your own computer only.
//
// First time:
//   1. Firebase console -> Project settings -> Service accounts -> Generate new private key.
//      Save the file OUTSIDE this folder. It gives full control of the database: never share or commit it.
//   2. cd tools && npm install
// Each time:
//   node reset-password.js <username> /path/to/key.json
//
// Before running it, make sure the person asking really owns the account (for example, a parent you know).
const path = require('path');
const crypto = require('crypto');

async function main() {
  const [username, keyFile] = process.argv.slice(2);
  if (!username || !keyFile) throw new Error('Usage: node reset-password.js <username> /path/to/key.json');
  const { initializeApp, cert } = require('firebase-admin/app');
  const { getAuth } = require('firebase-admin/auth');
  initializeApp({ credential: cert(require(path.resolve(keyFile))) });
  const auth = getAuth();
  const user = await auth.getUserByEmail(username.trim().toLowerCase().replace(/^@/, '') + '@stackle.app');
  const temp = crypto.randomBytes(9).toString('base64url');
  await auth.updateUser(user.uid, { password: temp });
  await auth.revokeRefreshTokens(user.uid); // signs out other devices
  console.log('Temporary password for ' + username + ': ' + temp);
  console.log('Send it privately and ask them to change it under Settings -> Change password.');
}
main().catch(e => { console.error(e.message); process.exit(1); });
