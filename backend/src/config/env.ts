
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  PORT: z.coerce
    .number()
    .int()
    .positive()
    .default(3000),

  CLIENT_ORIGIN: z
    .string()
    .url()
    .default('http://localhost:4200'),

  MONGODB_URI: z
    .string()
    .min(1, 'MONGODB_URI is required'),

  JWT_SECRET: z
    .string()
    .min(32, 'JWT_SECRET must contain at least 32 characters')
    .refine(
      (value) => value !== 'your-long-random-secret-here',
      'Please replace the default JWT secret'
    ),

  JWT_EXPIRES_IN: z
    .string()
    .regex(
      /^\d+[smhd]$/,
      'JWT_EXPIRES_IN must use a format such as 15m, 2h, or 7d'
    )
    .default('15m'),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('Invalid environment configuration:');

  console.error(
    parsedEnv.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))
  );

  process.exit(1);
}

export const env = parsedEnv.data;
