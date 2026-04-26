import express from 'express';
import { createMaintenanceRequest, getPropertyMaintenance } from '../controllers/maintenanceController.js';

import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createMaintenanceRequest);

router.route('/property/:propertyId')
  .get(authorize('owner', 'agent', 'admin'), getPropertyMaintenance);

export default router;
