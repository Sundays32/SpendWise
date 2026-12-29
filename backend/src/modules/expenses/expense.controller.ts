
import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
} from './expense.service.js';

import {
  createExpenseSchema,
  updateExpenseSchema,
} from './expense.validation.js';

import { AppError } from '../../utils/app-errors.utils.js';

// Get authenticated user ID
const getAuthenticatedUserId = (req: Request): string => {
  if (!req.userId) {
    throw new AppError(
      401,
      'Authentication is required'
    );
  }

  return req.userId;
};

// Create Expense
export const createExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);

    const validation = createExpenseSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const expense = await createExpense(
      userId,
      validation.data
    );

    res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: {
        expense,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get All Expenses
export const getExpensesController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);

    const expenses = await getExpenses(userId);

    res.status(200).json({
      success: true,
      message: 'Expenses retrieved successfully',
      data: {
        expenses,
        count: expenses.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Expense
export const getExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);
    const expenseId = req.params['id'];

    if (typeof expenseId !== 'string') {
      throw new AppError(400, 'Invalid expense ID');
    }

    const expense = await getExpenseById(
      userId,
      expenseId
    );

    res.status(200).json({
      success: true,
      message: 'Expense retrieved successfully',
      data: {
        expense,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update Expense
export const updateExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);
    const expenseId = req.params['id'];

    if (typeof expenseId !== 'string') {
      throw new AppError(400, 'Invalid expense ID');
    }

    const validation = updateExpenseSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const expense = await updateExpense(
      userId,
      expenseId,
      validation.data
    );

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: {
        expense,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete Expense
export const deleteExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);
    const expenseId = req.params['id'];

    if (typeof expenseId !== 'string') {
      throw new AppError(400, 'Invalid expense ID');
    }

    await deleteExpense(userId, expenseId);

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
