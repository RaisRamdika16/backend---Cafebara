import { Router } from 'express';
import { createOrder, payOrder, getAllOrders, getMyOrders } from '../controllers/order.controllers.js';
import { verifyToken } from '../middleware/token.js';
import { onlyAdmin } from '../middleware/auth-admin.js';

const router = Router();

router.post('/orders', verifyToken, createOrder);
router.put('/orders/bayar/:id', verifyToken, payOrder);
router.get('/orders', verifyToken, onlyAdmin, getAllOrders);
router.get('/orders/my', verifyToken, getMyOrders);

export default router;

//real code
// router.post('/orders', verifyToken, createOrder);
// router.put('/orders/bayar/:id', verifyToken, payOrder);
// router.get('/orders', verifyToken, onlyAdmin, getAllOrders);
// router.get('/orders/my', verifyToken, getMyOrders);
