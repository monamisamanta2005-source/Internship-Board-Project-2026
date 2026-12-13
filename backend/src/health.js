
'use strict';

const express = require('express');

function healthRouter(db, { version = process.env.APP_VERSION || 'dev' } = {}) {
  const router = express.Router();

  router.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      data: {
        uptime_s: Math.floor(process.uptime()),
        version
      }
    });
  });

  router.get('/ready', (req, res) => {
    try {
      if (db && typeof db.prepare === 'function') {
        db.prepare('SELECT 1').get();
      } else if (db && db.readyState === 1) {
        // MongoDB connected
      } else {
        throw new Error('Database is not connected');
      }

      res.status(200).json({
        status: 'ok',
        data: { db: 'ok' }
      });
    } catch (error) {
      res.status(503).json({
        status: 'error',
        error: {
          code: 'NOT_READY',
          message: 'Database is not ready'
        }
      });
    }
  });

  return router;
}

module.exports = { healthRouter };
