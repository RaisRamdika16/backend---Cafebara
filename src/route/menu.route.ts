import { Router } from 'express';
import { getAllMenus, createMenu, updateMenu, deleteMenu } from '../controllers/menu.controllers.js';
import { verifyToken } from '../middleware/token.js';
import { onlyAdmin } from '../middleware/auth-admin.js';
import { upload } from '../config/cloudinary.js';

const router = Router();


router.get('/menus', verifyToken, onlyAdmin, getAllMenus);
router.post('/menus', verifyToken, onlyAdmin, upload.single('foto_produk'), createMenu);
router.put('/menus/:id', verifyToken, onlyAdmin, upload.single('foto_produk'), updateMenu);
router.delete('/menus/:id', verifyToken, onlyAdmin, deleteMenu);

export default router;