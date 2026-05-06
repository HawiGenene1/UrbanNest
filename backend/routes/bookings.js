import express from 'express';
import { 
  createBooking, 
  getMyBookings, 
  updateBookingStatus,
  getAgentBookings
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createBooking);

router.route('/mybookings')
  .get(getMyBookings);

router.route('/agent')
  .get(authorize('agent', 'admin'), getAgentBookings);

router.route('/:id/status')
  .put(authorize('owner', 'agent', 'admin'), updateBookingStatus);

export default router;
