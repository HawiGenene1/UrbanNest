import express from 'express';
import { 
  getProperties, 
  getMyProperties,
  getPropertyById, 
  createProperty, 
  updateProperty, 
  approveProperty,
  deleteProperty 
} from '../controllers/propertyController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getProperties)
  .post(protect, authorize('owner', 'agent', 'admin'), createProperty);

router.get('/my', protect, authorize('owner', 'agent', 'admin'), getMyProperties);

router.route('/:id')
  .get(getPropertyById)
  .put(protect, authorize('owner', 'agent', 'admin'), updateProperty)
  .delete(protect, authorize('owner', 'admin'), deleteProperty);

router.put('/:id/approve', protect, authorize('admin'), approveProperty);

export default router;
