import { SORT_ORDER } from '../constants/index.js';
import Recipes from '../models/Recipe.js';
import User from '../models/User.js';
import createHttpError from 'http-errors';

export const getFavoriteRecipesService = async (
  userId,
  page = 1,
  limit = 12,
  sortBy = 'createdAt',
  sortOrder = SORT_ORDER.ASC,
) => {
  const pageNumber = Math.max(parseInt(page, 10), 1);
  const limitNumber = Math.max(parseInt(limit, 10), 1);
  const skip = (pageNumber - 1) * limitNumber;

  const user = await User.findById(userId).select('favorites');
  if (!user) throw createHttpError(404, 'User not found');

  const favoriteIds = [...new Set(user.favorites.map(String))]; 
  if (!favoriteIds.length) {
    return { recipes: [], total: 0, totalPages: 0, currentPage: pageNumber };
  }

  const allowedSort = ['createdAt','title','time','_id'];
  const field = allowedSort.includes(sortBy) ? sortBy : 'createdAt';
  const dir = sortOrder === 'desc' ? -1 : 1;

  const recipes = await Recipes.find({ _id: { $in: favoriteIds } })
    .sort({ [field]: dir })
    .skip(skip)
    .limit(limitNumber);

  const total = await Recipes.countDocuments({ _id: { $in: favoriteIds } });
  const totalPages = Math.ceil(total / limitNumber);

  return { recipes, total, totalPages, currentPage: pageNumber };
};