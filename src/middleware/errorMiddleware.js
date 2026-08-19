exports.notFoundHandler = (req, res, next) => {
  res.status(404).json({ success: false, message: 'Not Found' });
};

exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  const message = process.env.NODE_ENV === 'production' && status === 500 ? 'Something went wrong' : err.message || 'Internal Server Error';
  res.status(status).json({ success: false, message });
};
