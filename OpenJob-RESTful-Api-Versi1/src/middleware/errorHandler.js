const { ClientError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'failed',
      message: err.message,
    });
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      status: 'failed',
      message: 'Invalid or expired token',
    });
  }

  if (err.code === '23505') {
    return res.status(409).json({
      status: 'failed',
      message: 'Data already exists',
    });
  }

  console.error(err);
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error',
  });
};

module.exports = errorHandler;
