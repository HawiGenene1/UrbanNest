import express from 'express';
import { 
  getUsers, 
  getUserById, 
  updateUser, 
  deleteUser,
  toggleFavorite,
  getFavorites,
  getMyDocuments
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes here are protected
router.use(protect);

router.route('/favorites')
  .get(getFavorites);

router.route('/favorites/:propertyId')
  .post(toggleFavorite);

router.route('/documents')
  .get(getMyDocuments);

router.route('/')
  .get(authorize('admin'), getUsers);

router.route('/:id')
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);

export default router;
