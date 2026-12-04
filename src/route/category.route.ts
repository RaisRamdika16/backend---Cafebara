import { Router } from 'express';
import { categories } from '../controllers/category.controllers.js';
import { verifyToken } from '../middleware/token.js';

const router = Router();
router.get('/categories', verifyToken, categories);

export default router;