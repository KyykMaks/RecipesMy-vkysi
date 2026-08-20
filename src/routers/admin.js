import { Router } from 'express';
import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { authentication } from '../middlewares/Authentication.js';
import {
  getAllUsersController,
  updateUserRoleController,
  deleteUserController,
  deleteAnyRecipeController,
} from '../controllers/adminController.js';
import { isAdmin } from '../middlewares/isAdmin.js';

const router = Router();

router.get(
  '/users',
  authentication,
  isAdmin,
  ctrlWrapper(getAllUsersController),
);
router.patch(
  '/users/:userId/role',
  authentication,
  isAdmin,
  ctrlWrapper(updateUserRoleController),
);

router.delete(
  '/users/:userId',
  authentication,
  isAdmin,
  ctrlWrapper(deleteUserController),
);

router.delete(
  '/recipes/:recipeId',
  authentication,
  isAdmin,
  ctrlWrapper(deleteAnyRecipeController),
);
export default router;
