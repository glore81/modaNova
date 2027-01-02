import { Router } from 'express';
import { rates } from '../controllers/externalController.js';

const router = Router();

router.get('/', rates);

export default router;