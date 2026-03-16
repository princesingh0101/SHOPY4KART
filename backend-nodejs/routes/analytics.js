const express = require('express');
const { UserActivity, ProductAnalytics, SalesAnalytics } = require('../models/mongodb/analytics');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// POST /api/analytics/track - Track user activity
router.post('/track', authMiddleware, async (req, res) => {
  try {
    const { action, details } = req.body;

    if (!action) {
      return res.status(400).json({
        success: false,
        error: 'Action is required'
      });
    }

    const activityData = {
      userId: req.user.id,
      sessionId: req.sessionID || 'unknown',
      action,
      details: {
        ...details,
        userAgent: req.get('User-Agent'),
        ip: req.ip
      },
      metadata: {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        device: req.get('User-Agent')?.includes('Mobile') ? 'mobile' : 'desktop'
      }
    };

    await UserActivity.create(activityData);

    res.json({
      success: true,
      message: 'Activity tracked successfully'
    });

  } catch (error) {
    console.error('Track activity error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;