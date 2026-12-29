
import { Router } from 'express';

import {
  createExpenseController,
  getExpensesController,
  getExpenseController,
  updateExpenseController,
  deleteExpenseController,
} from './expense.controller.js';

import { authenticate } from '../../middleware/auth.middleware.js';

const router = Router();

// All expense routes require authentication.
router.use(authenticate);

// Create an expense
router.post('/', createExpenseController);

// Get all expenses belonging to the logged-in user
router.get('/', getExpensesController);

// Get a single expense
router.get('/:id', getExpenseController);

// Update an expense
router.patch('/:id', updateExpenseController);

// Delete an expense
router.delete('/:id', deleteExpenseController);

export default router;
