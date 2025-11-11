import express from 'express';
import {
  getClientBillingReport,
  getVendorBillingReport,
  getEmployeeIncentiveReport,
  getMonthlyAnalytics,
  exportReport
} from '../controllers/reportController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/client-billing', auth, authorize(['admin']), getClientBillingReport);
router.get('/vendor-billing/:vendorId', auth, getVendorBillingReport);
router.get('/employee-incentives/:employeeId', auth, getEmployeeIncentiveReport);
router.get('/monthly-analytics', auth, getMonthlyAnalytics);
router.get('/export', auth, exportReport);

export default router;
