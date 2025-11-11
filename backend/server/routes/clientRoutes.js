import express from 'express';
import {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
  getClientStats
} from '../controllers/clientController.js';
import { auth, authorize } from '../middleware/auth.js';
import { validateClient, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.get('/', auth, getAllClients);
router.get('/:id', auth, getClientById);
router.post('/', auth, authorize(['admin']), validateClient, handleValidationErrors, createClient);
router.put('/:id', auth, authorize(['admin']), updateClient);
router.delete('/:id', auth, authorize(['admin']), deleteClient);
router.get('/:clientId/stats', auth, getClientStats);

export default router;
