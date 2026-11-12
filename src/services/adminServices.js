import { SessionCollection } from '../models/Session.js';
import User from '../models/User.js';
import Recipe from '../models/Recipe.js';
import Recipes from '../models/Recipe.js';

export const getAllUsersService = async (query) => {
  const { page = 1, limit = 12, search } = query;
  const pageNumber = Math.max(parseInt(page, 10), 1);
  const limitNumber = parseInt(limit, 10);
  const skip = (pageNumber - 1) * limitNumber;

  const filter = {};

  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }
  const users = await User.find(filter)
    .select('name email role avatarUrl createdAt')
    .skip(skip)
    .limit(limitNumber);

  const total = await User.countDocuments(filter);
  const totalPages = Math.ceil(total / limitNumber);
  return {
    users,
    page: pageNumber,
    totalPages,
    total,
  };
};

export const getAdminRecipesService = async (userId, query) => {
  const { page = 1, limit = 12, search } = query;
  const pageNumber = Math.max(parseInt(page, 10), 1);
  const limitNumber = parseInt(limit, 10);
  const skip = (pageNumber - 1) * limitNumber;
  const filter = {
    owner: userId,
  };

  if (search) {
    filter.title = { $regex: search, $options: 'i' };
  }
  const recipes = await Recipe.find(filter)
    .populate('owner', 'name')
    .skip(skip)
    .limit(limitNumber);

  const total = await Recipe.countDocuments(filter);
  const totalPages = Math.ceil(total / limitNumber);

  return {
    recipes,
    page: pageNumber,
    totalPages,
    total,
  };
};

export const updateUserRoleService = async (userId, updateData) => {
  const user = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select('Name or role updated successfully');
  return user;
};

export const deleteUserService = async (userId, deleteRecipes = false) => {
  const user = await User.findById(userId);
  if (!user) {
    return null;
  }
  if (deleteRecipes) {
    await Recipes.deleteMany({ owner: userId });
  }
  await User.findByIdAndDelete(userId);
  await SessionCollection.deleteMany({ userId });
  return user;
};

export const deleteAnyRecipeService = async (recipeId) => {
  const recipe = await Recipe.findByIdAndDelete(recipeId);
  return recipe;
};
