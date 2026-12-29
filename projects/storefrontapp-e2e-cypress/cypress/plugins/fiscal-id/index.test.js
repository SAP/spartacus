/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const tasks = require('./index');

async function withHac(handler, run) {
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const config = {
    env: {
      FISCAL_ID_HAC_URL: 'http://127.0.0.1:' + server.address().port + '/hac',
      FISCAL_ID_HAC_PASSWORD: 'test-password',
    },
  };
  try {
    await run(tasks(config));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}
function response(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}
function defaultRoute(req, res) {
  if (req.url === '/hac/login') {
    response(res, 200, '<input value="login-token" name="_csrf">', {
      'Set-Cookie': 'JSESSIONID=initial; Path=/hac',
    });
    return true;
  }
  if (req.url === '/hac/j_spring_security_check') {
    response(res, 302, '', {
      Location: '/hac/',
      'Set-Cookie': 'JSESSIONID=authenticated; Path=/hac',
    });
    return true;
  }
  if (req.url === '/hac/console/scripting') {
    response(res, 200, '<meta content="script-token" name="_csrf">');
    return true;
  }
  return false;
}

test('HAC tasks authenticate, retain cookies, and send real configure/restore scripts', async () => {
  const received = [];
  await withHac(
    (req, res) => {
      if (defaultRoute(req, res)) return;
      assert.equal(req.url, '/hac/console/scripting/execute');
      assert.match(req.headers.cookie, /JSESSIONID=authenticated/);
      assert.equal(req.headers['x-csrf-token'], 'script-token');
      let payload = '';
      req.on('data', (chunk) => {
        payload += chunk;
      });
      req.on('end', () => {
        const form = new URLSearchParams(payload);
        assert.equal(form.get('commit'), 'true');
        assert.equal(form.get('scriptType'), 'groovy');
        const script = form.get('script');
        const encoded = script.match(/new String\('([^']+)'\.decodeBase64/)[1];
        const args = JSON.parse(Buffer.from(encoded, 'base64').toString());
        received.push(args);
        assert.match(script, /setFiscalIdValidators/);
        response(res, 200, {
          executionResult: JSON.stringify(
            args.action === 'snapshot'
              ? { saved: true }
              : args.action === 'restore'
                ? { restored: true }
                : { mode: args.mode }
          ),
        });
      });
    },
    async (client) => {
      assert.deepEqual(
        await client['fiscalId:snapshot'](['powertools-spa', 'apparel-uk-spa']),
        { saved: true }
      );
      assert.deepEqual(
        await client['fiscalId:configure']({
          site: 'powertools-spa',
          mode: 'SAP_REQUIRED_UNCHECKED',
          rules: false,
          regex: '^[Pp][Tt]\d{9}$',
          customRejectedValue: 'PT123456780',
        }),
        { mode: 'SAP_REQUIRED_UNCHECKED' }
      );
      assert.deepEqual(await client['fiscalId:restore'](), { restored: true });
    }
  );
  assert.deepEqual(
    received.map((entry) => entry.action),
    ['snapshot', 'configure', 'restore']
  );
  assert.equal(received[1].rules, false);
  assert.equal(received[1].customRejectedValue, 'PT123456780');
});

test('missing CSRF fails before backend mutation', async () => {
  let mutations = 0;
  await withHac(
    (req, res) => {
      if (req.url === '/hac/console/scripting') {
        response(res, 200, '<html>No CSRF</html>');
        return;
      }
      if (defaultRoute(req, res)) return;
      mutations++;
      response(res, 500, 'unexpected');
    },
    async (client) => {
      await assert.rejects(
        client['fiscalId:snapshot'](['powertools-spa']),
        /CSRF token/
      );
    }
  );
  assert.equal(mutations, 0);
});

test('backend setup errors are surfaced rather than reported as configured', async () => {
  await withHac(
    (req, res) => {
      if (defaultRoute(req, res)) return;
      response(res, 200, { stacktrace: 'Test backend has no Fiscal ID SPI' });
    },
    async (client) => {
      await assert.rejects(
        client['fiscalId:snapshot'](['powertools-spa']),
        /no Fiscal ID SPI/
      );
    }
  );
});
