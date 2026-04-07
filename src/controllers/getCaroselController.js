import { getCarusel } from '../services/randomCarusel.js';
import createHttpError from 'http-errors';

export const getCaroselController = async (req, res, next) => {
  try {
    const { finalRecepis, caruselRandom } = await getCarusel();
    if (!finalRecepis || !caruselRandom) {
      throw createHttpError(404, 'Recipes not found');
    }

    res.json({
      status: 200,
      message: `Successfully found categories!`,
      data: caruselRandom, 
  finalRecepis: finalRecepis
    });
  } catch (error) {
    next(error);
  }
};
