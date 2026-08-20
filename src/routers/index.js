import { Router } from 'express';

import recipesRouter from './recipesRouters.js';
import favoritesRouter from './favoritesRouter.js';
import categories from './categories.js';
import ingredients from './ingredients.js';
import auth from './auth.js';
import userRoutes from './userRoutes.js';
import caroselRouter from './carosel.js';
import areaRouter from './area.js';
import statsRouter from './statistics.js';
import adminRoutes from './admin.js';

// import addRecipeRouter from './AddRecipeRoutes.js';


const router = Router();

router.use('/auth', auth);
router.use('/users', userRoutes);
router.use('/categories', categories);
router.use('/ingredients', ingredients);
router.use('/area', areaRouter);
router.use('/favorites', favoritesRouter);
// router.use('/recipes/add', addRecipeRouter);
router.use('/recipes', recipesRouter);
router.use('/random', caroselRouter);
router.use('/stats', statsRouter);
router.use('/admin', adminRoutes);

export default router;
