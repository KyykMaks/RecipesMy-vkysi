import Recipes from '../models/Recipe.js';
import { SORT_ORDER } from '../constants/index.js';
import { Ingredient } from '../models/Ingredient.js';

export const searchRecipesService = async (query) => {
  const {
    category,
    ingredient,
    area,
    title,
    time,
    page = 1,
    limit = 12,
    sortOrder = SORT_ORDER.ASC,
    sortBy = 'createdAt',
  } = query;

  const pageNumber = Math.max(parseInt(page, 10), 1);
  const limitNumber = parseInt(limit, 10);
  const skip = (pageNumber - 1) * limitNumber;

  const filter = {};

  if (category) {
    const categoryIds = category.split(',').filter((id) => id);
    filter.category = { $in: categoryIds };
  }

  if (ingredient) {
    const ingredientIds = (
      await Ingredient.find({ name: { $regex: ingredient, $options: 'i' } })
    ).map((i) => i._id);
    filter['ingredients'] = { $elemMatch: { id: { $in: ingredientIds } } };
  }

  if (title) {
    filter.title = { $regex: title, $options: 'i' };
  }

  if (area) {
    filter.area = area;
  }

  if (time) {
    if (time.includes('-')) {
      const [min, max] = time.split('-').map(Number);
      filter.time = { $gte: min, $lte: max };
    } else {
      filter.time = parseInt(time, 10);
    }
  }

  const recipes = await Recipes.find(filter)
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limitNumber);

  const total = await Recipes.countDocuments(filter);
  const totalPages = Math.ceil(total / limitNumber);

  return { recipes, page: pageNumber, totalPages, total };
};
