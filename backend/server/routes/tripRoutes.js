import express from 'express';
import {
  getAllTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  getTripStats
} from '../controllers/tripController.js';
import { auth, authorize } from '../middleware/auth.js';
import { validateTrip, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.get('/', auth, getAllTrips);
router.get('/stats', auth, getTripStats);
router.get('/:id', auth, getTripById);
router.post('/', auth, validateTrip, handleValidationErrors, createTrip);
router.put('/:id', auth, updateTrip);
router.delete('/:id', auth, authorize(['admin']), deleteTrip);

export default router;
