import { Router } from 'express';
import { rates } from '../../../../ModaNova-Mansur-Kit/reference/server/src/controllers/externalController.js';

const router = Router();
router.get('/', rates);
export default router;
