
import { Types } from 'mongoose';

import { Expense } from '../../models/expense.model.js';
import { AppError } from '../../utils/app-errors.utils.js';

import type {
  ReportPeriod,
} from './report.validation.js';

// Report result types
interface ExpensePeriodResult {
  _id: Date;
  totalAmount: number;
  expenseCount: number;
}

interface ExpenseCategoryResult {
  _id: Types.ObjectId;
  totalAmount: number;
  expenseCount: number;
  category: {
    _id: Types.ObjectId;
    name: string;
    icon: string;
    color: string;
  };
}

interface ExpenseSummaryResult {
  totalAmount: number;
  expenseCount: number;
  averageAmount: number;
}

// Validate user ID
const validateUserId = (userId: string): Types.ObjectId => {
  if (!Types.ObjectId.isValid(userId)) {
    throw new AppError(401, 'Invalid authenticated user');
  }

  return new Types.ObjectId(userId);
};

// Get Daily, Weekly, or Monthly Expense Summary
export const getExpenseTrend = async (
  userId: string,
  startDate: Date,
  endDate: Date,
  period: ReportPeriod
) => {
  const userObjectId = validateUserId(userId);

  const unit =
    period === 'daily'
      ? 'day'
      : period === 'weekly'
        ? 'week'
        : 'month';

  const periodResults =
    await Expense.aggregate<ExpensePeriodResult>([
      {
        $match: {
          user: userObjectId,
          date: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateTrunc: {
              date: '$date',
              unit,
              timezone: 'UTC',
              ...(period === 'weekly' && {
                startOfWeek: 'monday',
              }),
            },
          },
          totalAmount: {
            $sum: '$amount',
          },
          expenseCount: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

  const totalAmount = periodResults.reduce(
    (total, item) => total + item.totalAmount,
    0
  );

  const totalExpenses = periodResults.reduce(
    (total, item) => total + item.expenseCount,
    0
  );

  return {
    period,
    startDate,
    endDate,
    totalAmount,
    totalExpenses,
    periods: periodResults.map((item) => ({
      date: item._id,
      totalAmount: item.totalAmount,
      expenseCount: item.expenseCount,
    })),
  };
};

// Get Expense Breakdown by Category
export const getCategoryBreakdown = async (
  userId: string,
  startDate: Date,
  endDate: Date
) => {
  const userObjectId = validateUserId(userId);

  const results =
    await Expense.aggregate<ExpenseCategoryResult>([
      {
        $match: {
          user: userObjectId,
          date: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: '$category',
          totalAmount: {
            $sum: '$amount',
          },
          expenseCount: {
            $sum: 1,
          },
        },
      },
      {
        $lookup: {
          from: 'categories',
          let: {
            categoryId: '$_id',
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    {
                      $eq: ['$_id', '$$categoryId'],
                    },
                    {
                      $eq: ['$user', userObjectId],
                    },
                  ],
                },
              },
            },
            {
              $project: {
                name: 1,
                icon: 1,
                color: 1,
              },
            },
          ],
          as: 'category',
        },
      },
      {
        $unwind: '$category',
      },
      {
        $sort: {
          totalAmount: -1,
        },
      },
    ]);

  const totalAmount = results.reduce(
    (total, item) => total + item.totalAmount,
    0
  );

  return {
    startDate,
    endDate,
    totalAmount,
    categories: results.map((item) => ({
      categoryId: item._id,
      name: item.category.name,
      icon: item.category.icon,
      color: item.category.color,
      totalAmount: item.totalAmount,
      expenseCount: item.expenseCount,
      percentage:
        totalAmount > 0
          ? Number(
              ((item.totalAmount / totalAmount) * 100).toFixed(2)
            )
          : 0,
    })),
  };
};

// Get Overall Summary for a Date Range
export const getDateRangeSummary = async (
  userId: string,
  startDate: Date,
  endDate: Date
) => {
  const userObjectId = validateUserId(userId);

  const results =
    await Expense.aggregate<ExpenseSummaryResult>([
      {
        $match: {
          user: userObjectId,
          date: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: null,
          totalAmount: {
            $sum: '$amount',
          },
          expenseCount: {
            $sum: 1,
          },
          averageAmount: {
            $avg: '$amount',
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalAmount: 1,
          expenseCount: 1,
          averageAmount: 1,
        },
      },
    ]);

  const summary = results[0];

  return {
    startDate,
    endDate,
    totalAmount: summary?.totalAmount ?? 0,
    totalExpenses: summary?.expenseCount ?? 0,
    averageAmount: summary?.averageAmount ?? 0,
  };
};
