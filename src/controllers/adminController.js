import {
  getAllUsersService,
  updateUserRoleService,
  deleteUserService,
  deleteAnyRecipeService,
} from '../services/adminServices.js';

export const getAllUsersController = async (req, res) => {
  const users = await getAllUsersService();
  res.status(200).json({
    status: 200,
    message: 'Users fetched successfully',
    data: users,
  });
};

export const updateUserRoleController = async (req, res) => {
  const { userId } = req.params;
  const { role } = req.body;

  if (req.user._id.toString() === userId && role !== 'admin') {
    return res.status(400).json({
      status: 400,
      message: 'You cannot delete yourself',
      data: null,
    });
  }
  const user = await updateUserRoleService(userId, role);
  if (!user) {
    return res.status(404).json({
      status: 404,
      message: 'User not found',
      data: null,
    });
  }
  res.status(200).json({
    status: 200,
    message: 'User role updated successfully',
    data: user,
  });
};

export const deleteUserController = async (req, res) => {
  const { userId } = req.params;

  if (req.user._id.toString() === userId) {
    return res.status(400).json({
      status: 400,
      message: 'You cannot delete yourself',
      data: null,
    });
  }
  const user = await deleteUserService(userId);
  res.status(200).json({
    status: 200,
    message: 'User deleted successfully',
    data: user,
  });
};

export const deleteAnyRecipeController = async (req, res) => {
  const { recipeId } = req.params;

  const recipe = await deleteAnyRecipeService(recipeId);
  if (!recipe) {
    return res.status(404).json({
      status: 404,
      message: 'Recipe not found',
      data: null,
    });
  }
  res.status(200).json({
    status: 200,
    message: 'Recipe deleted successfully',
    data: recipe,
  });
};
