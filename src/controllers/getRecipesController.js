import createHttpError from 'http-errors';
import { searchRecipesService } from '../services/getRecipesServices.js';
import { parseSortParams } from '../utils/sortOrder.js';

export const getRecipesController = async (req, res, next) => {
  try {
    const { sortBy, sortOrder } = parseSortParams(req.query);

    const result = await searchRecipesService({
      ...req.query,
      sortBy,
      sortOrder,
    });

    res.status(200).json({
      status: 200,
      message: "Recipes fetched successfully",
      data: result,
    });
  } catch (error) {
    next(createHttpError(400, error.message || "Invalid request parameters"));
  }
};
