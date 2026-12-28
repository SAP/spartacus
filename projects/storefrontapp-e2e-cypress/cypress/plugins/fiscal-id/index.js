/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

module.exports = function fiscalIdTasks(config) {
  const env = (name) => config.env[name] || process.env[name];
  const cookies = new Map();
  let authenticated = false;
  const baseUrl = () => {
    if (!env('FISCAL_ID_HAC_URL'))
      throw new Error('Set FISCAL_ID_HAC_URL to the test backend HAC URL.');
    return String(env('FISCAL_ID_HAC_URL')).replace(/\/$/, '');
  };
  function request(route, method = 'GET', body, headers = {}) {
    const url = new URL(baseUrl() + route);
    const payload = body ? new URLSearchParams(body).toString() : undefined;
    return new Promise((resolve, reject) => {
      const transport = url.protocol === 'https:' ? https : http;
      const req = transport.request(
        url,
        {
          method,
          rejectUnauthorized:
            env('FISCAL_ID_HAC_INSECURE') !== true &&
            env('FISCAL_ID_HAC_INSECURE') !== 'true',
          headers: {
            Cookie: [...cookies].map(([k, v]) => k + '=' + v).join('; '),
            ...(payload
              ? {
                  'Content-Type': 'application/x-www-form-urlencoded',
                  'Content-Length': Buffer.byteLength(payload),
                }
              : {}),
            ...headers,
          },
        },
        (res) => {
          for (const value of res.headers['set-cookie'] || []) {
            const pair = value.split(';')[0];
            const index = pair.indexOf('=');
            cookies.set(pair.slice(0, index), pair.slice(index + 1));
          }
          let data = '';
          res.on('data', (chunk) => {
            data += chunk;
          });
          res.on('end', () =>
            resolve({
              status: res.statusCode,
              headers: res.headers,
              body: data,
            })
          );
        }
      );
      req.setTimeout(60000, () =>
        req.destroy(new Error('HAC request timed out.'))
      );
      req.on('error', reject);
      req.end(payload);
    });
  }
  function csrf(html) {
    const tags = html.match(/<(?:meta|input)\b[^>]*>/gi) || [];
    for (const tag of tags) {
      if (/name=["']_csrf["']/i.test(tag)) {
        const match = tag.match(/(?:content|value)=["']([^"']+)["']/i);
        if (match) return match[1];
      }
    }
    throw new Error(
      'HAC CSRF token is missing; verify the HAC URL and authentication.'
    );
  }
  async function login() {
    const password = env('FISCAL_ID_HAC_PASSWORD');
    if (!password)
      throw new Error(
        'Set FISCAL_ID_HAC_PASSWORD through an environment variable; do not commit credentials.'
      );
    const page = await request('/login');
    const response = await request('/j_spring_security_check', 'POST', {
      j_username: env('FISCAL_ID_HAC_USERNAME') || 'admin',
      j_password: password,
      _csrf: csrf(page.body),
    });
    if (
      response.status !== 302 ||
      /error|login/i.test(response.headers.location || '')
    )
      throw new Error('HAC authentication failed.');
    authenticated = true;
  }
  async function execute(args) {
    if (!authenticated) await login();
    const page = await request('/console/scripting');
    if (page.status !== 200) {
      authenticated = false;
      throw new Error('HAC scripting console is unavailable.');
    }
    const encoded = Buffer.from(JSON.stringify(args)).toString('base64');
    const script = fs
      .readFileSync(path.join(__dirname, 'configure.groovy'), 'utf8')
      .replace(
        '// CYPRESS_ARGUMENTS',
        "def args = new JsonSlurper().parseText(new String('" +
          encoded +
          "'.decodeBase64(), 'UTF-8'))"
      );
    const response = await request(
      '/console/scripting/execute',
      'POST',
      { script, scriptType: 'groovy', commit: 'true' },
      { 'X-CSRF-TOKEN': csrf(page.body), Accept: 'application/json' }
    );
    if (response.status !== 200)
      throw new Error('HAC scripting failed with HTTP ' + response.status);
    const result = JSON.parse(response.body);
    if (result.stacktrace || result.exception)
      throw new Error(
        'Fiscal ID backend setup failed: ' +
          (result.stacktrace || result.exception)
      );
    return JSON.parse(result.executionResult);
  }
  return {
    'fiscalId:snapshot': (sites) => execute({ action: 'snapshot', sites }),
    'fiscalId:configure': (settings) =>
      execute({ ...settings, action: 'configure' }),
    'fiscalId:restore': () => execute({ action: 'restore' }),
  };
};
