import { getCarusel } from '../services/randomCarusel.js';
import createHttpError from 'http-errors';

export const getCaroselController = async (req, res, next) => {
  try {
    const carusel = await getCarusel();
    if (!carusel) {
      throw createHttpError(404, 'categories not found');
    }

    res.json({
      status: 200,
      message: `Successfully found categories!`,
      data: carusel,
    });
  } catch (error) {
    next(error);
  }
};
