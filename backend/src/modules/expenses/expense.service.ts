
import mongoose from 'mongoose';

import { Expense } from '../../models/expense.model.js';
import { Category } from '../../models/category.model.js';
import { AppError } from '../../utils/app-errors.utils.js';

import type {
  CreateExpenseInput,
  UpdateExpenseInput,
} from './expense.validation.js';

// Validate Category Ownership and Subcategory
const validateCategory = async (
  userId: string,
  categoryId: string,
  subcategory?: string
): Promise<void> => {
  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    throw new AppError(400, 'Invalid category ID');
  }

  const category = await Category.findOne({
    _id: categoryId,
    user: userId,
  });

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  if (
    subcategory !== undefined &&
    !category.subcategories.includes(subcategory)
  ) {
    throw new AppError(
      400,
      'Subcategory does not belong to the selected category'
    );
  }
};

// Create Expense
export const createExpense = async (
  userId: string,
  input: CreateExpenseInput
) => {
  await validateCategory(
    userId,
    input.category,
    input.subcategory
  );

  // Remove undefined optional properties before passing data to Mongoose.
  const expenseData = {
    user: userId,
    title: input.title,
    amount: input.amount,
    category: input.category,
    paymentMethod: input.paymentMethod,

    ...(input.subcategory !== undefined && {
      subcategory: input.subcategory,
    }),

    ...(input.date !== undefined && {
      date: new Date(input.date),
    }),

    ...(input.notes !== undefined && {
      notes: input.notes,
    }),
  };

  const expense = await Expense.create(expenseData);

  return expense;
};

// Get All Expenses
export const getExpenses = async (userId: string) => {
  return Expense.find({
    user: userId,
  })
    .populate('category', 'name icon color image')
    .sort({
      date: -1,
      createdAt: -1,
    });
};

// Get Single Expense
export const getExpenseById = async (
  userId: string,
  expenseId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(expenseId)) {
    throw new AppError(400, 'Invalid expense ID');
  }

  const expense = await Expense.findOne({
    _id: expenseId,
    user: userId,
  }).populate('category', 'name icon color image');

  if (!expense) {
    throw new AppError(404, 'Expense not found');
  }

  return expense;
};

// Update Expense
export const updateExpense = async (
  userId: string,
  expenseId: string,
  input: UpdateExpenseInput
) => {
  if (!mongoose.Types.ObjectId.isValid(expenseId)) {
    throw new AppError(400, 'Invalid expense ID');
  }

  const existingExpense = await Expense.findOne({
    _id: expenseId,
    user: userId,
  });

  if (!existingExpense) {
    throw new AppError(404, 'Expense not found');
  }

  const categoryId =
    input.category !== undefined
      ? input.category
      : existingExpense.category.toString();

  const subcategory =
    input.subcategory !== undefined
      ? input.subcategory
      : existingExpense.subcategory;

  await validateCategory(
    userId,
    categoryId,
    subcategory
  );

  // Build update object without undefined properties.
  const updateData = {
    ...(input.title !== undefined && {
      title: input.title,
    }),

    ...(input.amount !== undefined && {
      amount: input.amount,
    }),

    ...(input.category !== undefined && {
      category: input.category,
    }),

    ...(input.subcategory !== undefined && {
      subcategory: input.subcategory,
    }),

    ...(input.date !== undefined && {
      date: new Date(input.date),
    }),

    ...(input.notes !== undefined && {
      notes: input.notes,
    }),

    ...(input.paymentMethod !== undefined && {
      paymentMethod: input.paymentMethod,
    }),
  };

  const expense = await Expense.findOneAndUpdate(
    {
      _id: expenseId,
      user: userId,
    },
    {
      $set: updateData,
    },
    {
      new: true,
      runValidators: true,
    }
  ).populate('category', 'name icon color image');

  if (!expense) {
    throw new AppError(404, 'Expense not found');
  }

  return expense;
};

// Delete Expense
export const deleteExpense = async (
  userId: string,
  expenseId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(expenseId)) {
    throw new AppError(400, 'Invalid expense ID');
  }

  const expense = await Expense.findOneAndDelete({
    _id: expenseId,
    user: userId,
  });

  if (!expense) {
    throw new AppError(404, 'Expense not found');
  }

  return expense;
};
