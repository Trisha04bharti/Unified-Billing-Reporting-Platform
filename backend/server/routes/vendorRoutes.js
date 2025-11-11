import express from 'express';
import {
  getAllVendors,
  getVendorById,
  createVendor,
  updateVendor,
  deleteVendor
} from '../controllers/vendorController.js';
import { auth, authorize } from '../middleware/auth.js';
import { validateVendor, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.get('/', auth, getAllVendors);
router.get('/:id', auth, getVendorById);
router.post('/', auth, authorize(['admin']), validateVendor, handleValidationErrors, createVendor);
router.put('/:id', auth, authorize(['admin']), updateVendor);
router.delete('/:id', auth, authorize(['admin']), deleteVendor);

export default router;
