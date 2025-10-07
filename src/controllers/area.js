import createHttpError from 'http-errors';
import { getArea } from '../services/area.js';

export const getAreaController = async (req, res) => {
  const Area = await getArea();

  if (!Area) {
    throw createHttpError(404, 'Area not found');
  }

  res.json({
    status: 200,
    message: `Successfully found Area!`,
    data: Area,
  });
};

