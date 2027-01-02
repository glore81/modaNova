import { Router } from 'express';
import { validateId } from '../middleware/validateId.js';
import * as categories from '../../../../ModaNova-Mansur-Kit/reference/server/src/controllers/categoryController.js';

const router = Router();
router.param('id', (req, res, next, value) => {
    if (!/^\d+$/.test(value) || Number(value) > 2147483647 || Number(value) <= 0) {
        return res.status(400).json({ error: 'Invalid ID' });
    }
    return next();
});
router.get('/', categories.list);
router.post('/', categories.create);
router.get('/:id', validateId, categories.getOne);
router.put('/:id', validateId, categories.update);
router.delete('/:id', validateId, categories.remove);
export default router;
