import express from 'express';
import { 
  createBooking, 
  getMyBookings, 
  updateBookingStatus 
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createBooking);

router.route('/mybookings')
  .get(getMyBookings);

router.route('/:id/status')
  .put(authorize('owner', 'agent', 'admin'), updateBookingStatus);

export default router;
