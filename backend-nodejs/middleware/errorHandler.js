const { SystemLog } = require('../models/mongodb/content');

const errorHandler = async (err, req, res, next) => {
  try {
    // Log error to MongoDB
    await SystemLog.create({
      level: 'error',
      message: err.message,
      service: 'api',
      userId: req.user?.id,
      sessionId: req.sessionID,
      action: `${req.method}_${req.originalUrl}`,
      details: {
        error: err.message,
        stack: err.stack,
        code: err.code,
        statusCode: err.statusCode
      },
      stack: err.stack,
      metadata: {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        url: req.originalUrl,
        method: req.method,
        body: req.method !== 'GET' ? req.body : undefined
      },
      tags: ['error', req.method.toLowerCase()]
    });
  } catch (logError) {
    console.error('Error logging to MongoDB:', logError);
  }

  // Default error response
  let error = { ...err };
  error.message = err.message;

  // Log to console
  console.error(err);

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = {
      success: false,
      error: message,
      statusCode: 404
    };
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    error = {
      success: false,
      error: message,
      statusCode: 400
    };
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = {
      success: false,
      error: message.join(', '),
      statusCode: 400
    };
  }

  // MySQL errors
  if (err.code === 'ER_DUP_ENTRY') {
    error = {
      success: false,
      error: 'Duplicate entry',
      statusCode: 409
    };
  }

  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    error = {
      success: false,
      error: 'Referenced record does not exist',
      statusCode: 400
    };
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = {
      success: false,
      error: 'Invalid token',
      statusCode: 401
    };
  }

  if (err.name === 'TokenExpiredError') {
    error = {
      success: false,
      error: 'Token expired',
      statusCode: 401
    };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.error || error.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      details: err
    })
  });
};

module.exports = errorHandler;