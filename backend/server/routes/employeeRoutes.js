import express from 'express';
import {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeIncentives
} from '../controllers/employeeController.js';
import { auth, authorize } from '../middleware/auth.js';
import { validateEmployee, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.get('/', auth, getAllEmployees);
router.get('/:id', auth, getEmployeeById);
router.post('/', auth, authorize(['admin']), validateEmployee, handleValidationErrors, createEmployee);
router.put('/:id', auth, authorize(['admin']), updateEmployee);
router.delete('/:id', auth, authorize(['admin']), deleteEmployee);
router.get('/:id/incentives', auth, getEmployeeIncentives);

export default router;
