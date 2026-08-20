import createHttpError from 'http-errors';

export const isAdmin = (req, res, next) => {
  
  if (req.user.role !== 'admin') {
    next(createHttpError(403, 'Access denied'));
    return;
  }
  next();
};
