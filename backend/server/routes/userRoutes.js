import express from 'express';
import { getAllUsers, getUserById, updateUser, deleteUser, deactivateUser } from '../controllers/userController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, authorize(['admin']), getAllUsers);
router.get('/:id', auth, getUserById);
router.put('/:id', auth, updateUser);
router.delete('/:id', auth, authorize(['admin']), deleteUser);
router.post('/:id/deactivate', auth, authorize(['admin']), deactivateUser);

export default router;
