import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { createAlert, favoriteProduct, removeAlert } from '../controllers/userController';

const router = Router();

router.post('/favorites', authMiddleware, favoriteProduct);
router.post('/alerts', authMiddleware, createAlert);
router.delete('/alerts/:id', authMiddleware, removeAlert);

export default router;
