
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');

const { redact, createLogger, requestLogger } = require('../src/logger');
const { requestId } = require('../src/request-id');
const { healthRouter } = require('../src/health');

// Test 1: Sensitive information should be hidden
test('redact hides sensitive information', () => {
  const data = {
    username: 'student',
    password: 'secret123',
    details: {
      token: 'abc123'
    }
  };

  const result = redact(data);

  assert.equal(result.password, '[redacted]');
  assert.equal(result.details.token, '[redacted]');
});

// Test 2: Logger should create valid JSON lines
test('logger writes JSON log lines', () => {
  const lines = [];

  const logger = createLogger({
    write: (line) => lines.push(line),
    level: 'info',
    now: () => '2026-12-13T00:00:00.000Z'
  });

  logger.info('test message', { status: 200 });

  const entry = JSON.parse(lines[0]);

  assert.equal(entry.level, 'info');
  assert.equal(entry.msg, 'test message');
  assert.equal(entry.status, 200);
});

// Test 3: Request logger should log HTTP requests
test('request logger records requests', async () => {
  const lines = [];

  const logger = createLogger({
    write: (line) => lines.push(line)
  });

  const app = express();

  app.use(requestId());
  app.use(requestLogger(logger));

  app.get('/test', (req, res) => {
    res.json({ success: true });
  });

  const server = app.listen(0);

  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/test`);

    assert.equal(response.status, 200);

    await new Promise(resolve => setImmediate(resolve));

    assert.ok(lines.length > 0);

    const entry = JSON.parse(lines[0]);
    assert.equal(entry.method, 'GET');
    assert.equal(entry.status, 200);
    assert.ok(entry.request_id);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

// Test 4: Health and readiness endpoints
test('health and ready endpoints work', async () => {
  const db = {
    prepare: () => ({
      get: () => ({ result: 1 })
    })
  };

  const app = express();
  app.use(healthRouter(db));

  const server = app.listen(0);

  try {
    const address = server.address();
    const base = `http://127.0.0.1:${address.port}`;

    const health = await fetch(`${base}/health`);
    const ready = await fetch(`${base}/ready`);

    assert.equal(health.status, 200);
    assert.equal(ready.status, 200);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

// Test 5: Request ID and unavailable database
test('request IDs work and broken database returns 503', async () => {
  const brokenDb = {
    prepare: () => {
      throw new Error('Database unavailable');
    }
  };

  const app = express();

  app.use(requestId());
  app.use(healthRouter(brokenDb));

  const server = app.listen(0);

  try {
    const address = server.address();
    const response = await fetch(
      `http://127.0.0.1:${address.port}/ready`
    );

    assert.equal(response.status, 503);
    assert.ok(response.headers.get('x-request-id'));
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
