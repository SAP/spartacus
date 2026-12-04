/* SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 * SPDX-License-Identifier: Apache-2.0 */
'use strict';
const { randomBytes, randomUUID } = require('node:crypto');
const { writeFileSync, chmodSync } = require('node:fs');
async function login(registry, destination) {
  const url = new URL(registry);
  if (
    url.protocol !== 'http:' ||
    !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  ) {
    throw new Error('Local registry login requires a loopback HTTP origin');
  }
  if (!destination) throw new Error('A private npmrc destination is required');
  const name = 'release-local-' + randomUUID();
  const response = await fetch(
    new URL('/-/user/org.couchdb.user:' + name, url),
    {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name,
        password: randomBytes(32).toString('hex'),
        email: name + '@example.invalid',
        type: 'user',
        roles: [],
        date: new Date().toISOString(),
      }),
    }
  );
  if (!response.ok)
    throw new Error('Local registry registration failed: ' + response.status);
  const result = await response.json();
  if (typeof result.token !== 'string' || !result.token)
    throw new Error('Local registry did not return a token');
  writeFileSync(
    destination,
    'registry=' +
      url.origin +
      '/\n@spartacus:registry=' +
      url.origin +
      '/\n//' +
      url.host +
      '/:_authToken=' +
      result.token +
      '\n',
    { mode: 0o600 }
  );
  chmodSync(destination, 0o600);
}
module.exports = { login };
if (require.main === module)
  login(process.argv[2], process.argv[3]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
