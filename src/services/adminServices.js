import { SessionCollection } from '../models/Session.js';
import User from '../models/User.js';
import Recipe from '../models/Recipe.js';

export const getAllUsersService = async () => {
  const users = await User.find().select('name email role avatarUrl createdAt');
  return users;
};

export const updateUserRoleService = async (userId, role) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { role },
    { new: true, runValidators: true },
  ).select('name email role avatarUrl createdAt');
  return user;
};

export const deleteUserService = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) {
    return null;
  }
  await SessionCollection.deleteMany({ userId });
  return user;
};

export const deleteAnyRecipeService = async (recipeId) => {
  const recipe = await Recipe.findByIdAndDelete(recipeId);
  return recipe;
};
