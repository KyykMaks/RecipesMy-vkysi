import { Router } from 'express';

import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { getCaroselController } from '../controllers/getCaroselController.js';


const router = Router();

router.get('/', ctrlWrapper(getCaroselController));

export default router;

