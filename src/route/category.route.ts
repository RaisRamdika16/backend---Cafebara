import { Router } from 'express';
import { categories } from '../controllers/category.controllers.js';
// import { verifyToken } from '../middleware/token.js';

const router = Router();
router.get('/categories', categories);

export default router;