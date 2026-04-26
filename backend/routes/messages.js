import express from 'express';
import { sendMessage, getMyMessages } from '../controllers/messageController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getMyMessages)
  .post(sendMessage);

export default router;
