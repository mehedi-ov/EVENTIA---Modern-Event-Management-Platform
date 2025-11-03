import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrder,
  updatePaymentStatus
} from '../controllers/orderController.js';
import { authenticate } from '../middleware/auth.js';
import { validateOrder } from '../middleware/validation.js';

const router = express.Router();

router.route('/')
  .get(authenticate, getMyOrders)
  .post(authenticate, validateOrder, createOrder);

router.route('/:id')
  .get(authenticate, getOrder);

router.route('/:id/payment')
  .put(authenticate, updatePaymentStatus);

export default router;