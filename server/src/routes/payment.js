import express from 'express';
import { createPaymentSession, handleWebhook } from '../controllers/paymentController.js';

const router = express.Router();

router.route('/create-session').post(createPaymentSession);
router.route('/webhook').post(express.raw({type: 'application/json'}), handleWebhook);

export default router;