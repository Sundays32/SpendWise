
import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import {
  getExpenseTrend,
  getCategoryBreakdown,
  getDateRangeSummary,
} from './report.service.js';

import {
  reportPeriodSchema,
  dateRangeSchema,
} from './report.validation.js';

import { AppError } from '../../utils/app-errors.utils.js';

// Get authenticated user ID
const getUserId = (req: Request): string => {
  if (!req.userId) {
    throw new AppError(
      401,
      'Authentication is required'
    );
  }

  return req.userId;
};

// Get Daily, Weekly, or Monthly Expense Trend
export const getExpenseTrendController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getUserId(req);

    const periodValidation = reportPeriodSchema.safeParse(
      req.query['period']
    );

    if (!periodValidation.success) {
      res.status(400).json({
        success: false,
        message: 'Invalid report period',
        errors: periodValidation.error.flatten(),
      });
      return;
    }

    const dateValidation = dateRangeSchema.safeParse({
      startDate: req.query['startDate'],
      endDate: req.query['endDate'],
    });

    if (!dateValidation.success) {
      res.status(400).json({
        success: false,
        message: 'Invalid date range',
        errors: dateValidation.error.flatten(),
      });
      return;
    }

    const { startDate, endDate } = dateValidation.data;

    const report = await getExpenseTrend(
      userId,
      new Date(startDate),
      new Date(endDate),
      periodValidation.data
    );

    res.status(200).json({
      success: true,
      message: 'Expense trend report retrieved successfully',
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

// Get Expense Breakdown by Category
export const getCategoryBreakdownController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getUserId(req);

    const validation = dateRangeSchema.safeParse({
      startDate: req.query['startDate'],
      endDate: req.query['endDate'],
    });

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Invalid date range',
        errors: validation.error.flatten(),
      });
      return;
    }

    const { startDate, endDate } = validation.data;

    const report = await getCategoryBreakdown(
      userId,
      new Date(startDate),
      new Date(endDate)
    );

    res.status(200).json({
      success: true,
      message: 'Category expense report retrieved successfully',
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

// Get Overall Summary for a Date Range
export const getDateRangeSummaryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getUserId(req);

    const validation = dateRangeSchema.safeParse({
      startDate: req.query['startDate'],
      endDate: req.query['endDate'],
    });

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Invalid date range',
        errors: validation.error.flatten(),
      });
      return;
    }

    const { startDate, endDate } = validation.data;

    const report = await getDateRangeSummary(
      userId,
      new Date(startDate),
      new Date(endDate)
    );

    res.status(200).json({
      success: true,
      message: 'Expense summary retrieved successfully',
      data: report,
    });
  } catch (error) {
    next(error);
  }
};
