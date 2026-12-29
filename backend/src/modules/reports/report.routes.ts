
import { Router } from 'express';

import {
  getExpenseTrendController,
  getCategoryBreakdownController,
  getDateRangeSummaryController,
} from './report.controller.js';

import { authenticate } from '../../middleware/auth.middleware.js';

const router = Router();

// All report routes require authentication.
router.use(authenticate);

// Daily, weekly, and monthly expense trend
// GET /api/v1/reports/trend?period=monthly&startDate=...&endDate=...
router.get('/trend', getExpenseTrendController);

// Expense breakdown by category
// GET /api/v1/reports/categories?startDate=...&endDate=...
router.get('/categories', getCategoryBreakdownController);

// Overall expense summary for a date range
// GET /api/v1/reports/summary?startDate=...&endDate=...
router.get('/summary', getDateRangeSummaryController);

export default router;
