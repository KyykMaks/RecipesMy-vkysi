import Recipes from '../models/Recipe.js';
import createHttpError from 'http-errors';

export const getMyUpdateRecipesController = async (req, res) => {
  const { recipeId } = req.params;
  const userId = req.user._id;

  const recipe = await Recipes.findById(recipeId);

  if (!recipe) {
    throw createHttpError(404, 'Recipe not found');
  }

  if (!recipe.owner.equals(userId)) {
    throw createHttpError(403, 'You can only edit your own recipes');
  }

  const updatedRecipe = await Recipes.findByIdAndUpdate(recipeId, req.body, {
    new: true,
    runValidators: true, 
  });

  res.json({
    status: 200,
    message: `Recipe updated successfully`,
    recipe: updatedRecipe,
  });
};