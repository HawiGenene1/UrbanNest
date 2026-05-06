import express from 'express';
import { registerUser, authUser, forgotPassword, resetPassword, verifyOTP } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/forgotpassword', forgotPassword);
router.put('/resetpassword/:resetToken', resetPassword);
router.post('/verify-otp', verifyOTP);

export default router;
