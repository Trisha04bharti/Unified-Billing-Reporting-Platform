import express from 'express';
import { login, register, getCurrentUser, logout, changePassword } from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import { validateLogin, validateRegister, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.post('/login', validateLogin, handleValidationErrors, login);
router.post('/register', validateRegister, handleValidationErrors, register);
router.get('/me', auth, getCurrentUser);
router.post('/logout', auth, logout);
router.post('/change-password', auth, changePassword);

export default router;
