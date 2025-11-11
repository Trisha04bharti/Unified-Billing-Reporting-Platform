import express from 'express';
import { calculateVendorBilling, getBillingHistory, getBillingSummary } from '../controllers/billingController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/calculate', auth, calculateVendorBilling);
router.get('/history/:vendorId', auth, getBillingHistory);
router.get('/summary/:clientId', auth, authorize(['admin']), getBillingSummary);

export default router;
