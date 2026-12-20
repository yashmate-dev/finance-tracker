import { Router } from 'express';
import requireAuth from '../middleware/requireAuth.js';
import { getAll, add, destroy } from '../controllers/transactionController.js';

// Route: only maps addresses to controller functions
const router = Router();
router.use(requireAuth);
router.get('/', getAll);
router.post('/', add);
router.delete('/:id', destroy);

export default router;
