import { Router } from 'express';

import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { getStatistiController } from '../controllers/statistics.js';

const router = Router();

router.get('/', ctrlWrapper(getStatistiController));

export default router;
