// src/api/middlewares/errorHandler.js

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${new Date().toISOString()}: ${err.message}`);

  const statusCode = err.statusCode || 500;
  // const errorMessage = err.statusCode ? err.message : 'Ocurrió un error inesperado en el servidor.';
  const errorMessage =
    statusCode === 23505 ? (statusCode = 409) : (statusCode = statusCode);

  res.status(statusCode).json({
    error: {
      message: errorMessage,
      statusCode: statusCode,
    },
  });
};

module.exports = errorHandler;
