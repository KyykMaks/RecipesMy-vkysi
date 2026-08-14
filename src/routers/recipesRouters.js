import { Router } from 'express';

import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { isValidIdRecipe } from '../middlewares/isValidIdRecipe.js';

import { getOwnRecipesController } from '../controllers/ownProfileController.js';
import { getRecipeByIdController } from '../controllers/recipeControllers.js';
import { getRecipesController } from '../controllers/getRecipesController.js';
import { authentication } from '../middlewares/Authentication.js';
import { addRecipe } from '../controllers/AddRecipeController.js';
import { upload } from '../middlewares/upload.js';
import { getMyDeletedRecipesController } from "../controllers/myDeletedRecipesController.js";
import { getMyUpdateRecipesController } from "../controllers/myUpdateRecipesController.js";

const router = Router();

router.get('/', ctrlWrapper(getRecipesController));

router.get('/my', authentication, ctrlWrapper(getOwnRecipesController));

router.get('/:recipeId', isValidIdRecipe, ctrlWrapper(getRecipeByIdController));

router.post(
  '/add',
  authentication,
  upload.single('image'),
  ctrlWrapper(addRecipe),
);

router.delete(
  "/:recipeId",
  authentication,
  ctrlWrapper(getMyDeletedRecipesController)
);

router.patch(
  "/:recipeId",
  authentication,
  upload.single('image'),
  ctrlWrapper(getMyUpdateRecipesController)
);


export default router;
