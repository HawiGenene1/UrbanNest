import express from 'express';
import { createMaintenanceRequest, getPropertyMaintenance, getMyMaintenanceRequests, getOwnerMaintenanceRequests } from '../controllers/maintenanceController.js';

import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createMaintenanceRequest);

router.route('/my')
  .get(getMyMaintenanceRequests);

router.route('/owner')
  .get(authorize('owner', 'admin'), getOwnerMaintenanceRequests);

router.route('/property/:propertyId')
  .get(authorize('owner', 'agent', 'admin'), getPropertyMaintenance);

export default router;
