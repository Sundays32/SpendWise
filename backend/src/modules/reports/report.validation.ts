
import { z } from 'zod';

// Report Period Validation
export const reportPeriodSchema = z.enum([
  'daily',
  'weekly',
  'monthly',
]);

// Date Range Validation
export const dateRangeSchema = z
  .object({
    startDate: z
      .string()
      .datetime({
        message: 'Invalid start date',
      }),

    endDate: z
      .string()
      .datetime({
        message: 'Invalid end date',
      }),
  })
  .refine(
    (data) =>
      new Date(data.startDate).getTime() <=
      new Date(data.endDate).getTime(),
    {
      message: 'Start date must be before or equal to end date',
      path: ['startDate'],
    }
  );

// TypeScript Types
export type ReportPeriod = z.infer<
  typeof reportPeriodSchema
>;

export type DateRangeInput = z.infer<
  typeof dateRangeSchema
>;
