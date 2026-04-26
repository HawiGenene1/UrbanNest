import express from 'express';
import { processPayment, getMyPayments } from '../controllers/paymentController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(processPayment);

router.route('/mypayments')
  .get(getMyPayments);

export default router;
