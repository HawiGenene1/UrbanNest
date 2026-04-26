import express from 'express';
import { 
  getAdminStats, 
  getOwnerStats, 
  getAgentStats 
} from '../controllers/analyticsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/admin', authorize('admin'), getAdminStats);
router.get('/owner', authorize('owner', 'admin'), getOwnerStats);
router.get('/agent', authorize('agent', 'admin'), getAgentStats);

export default router;
