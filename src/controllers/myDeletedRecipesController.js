import Recipes from '../models/Recipe.js';
import createHttpError from 'http-errors';

export const getMyDeletedRecipesController = async (req, res) => {
  const { recipeId } = req.params;
  const userId = req.user._id;

  const recipe = await Recipes.findById(recipeId);

  if (!recipe) {
    throw createHttpError(404, 'Recipe not found');
  }
  if (recipe.owner.toString() !== userId.toString()) {
    throw createHttpError(403, 'Forbidden');
  }
  await Recipes.findByIdAndDelete(recipeId);
  res.json({
    status: 200,
    message: `Recepis deleted`,
  });
};
