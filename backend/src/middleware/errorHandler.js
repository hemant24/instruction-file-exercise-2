const { errorResponse } = require('../helpers/response');

// Central error handler — registered last in app.js via app.use(errorHandler).
// Do not add domain-specific logic here. Throw errors with a `.status` property
// from routes or services and this handler formats them uniformly.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  errorResponse(res, err.message || 'Internal server error', err.status || 500);
};

module.exports = errorHandler;
