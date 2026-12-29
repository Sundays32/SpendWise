
import mongoose, {
  Schema,
  Types,
  Document,
} from 'mongoose';

export interface IExpense extends Document {
  user: Types.ObjectId;
  category: Types.ObjectId;
  title: string;
  amount: number;
  subcategory?: string;
  date: Date;
  notes?: string;
  paymentMethod:
    | 'cash'
    | 'card'
    | 'upi'
    | 'bank_transfer'
    | 'other';

  createdAt: Date;
  updatedAt: Date;
}

const expenseSchema = new Schema<IExpense>(
  {
    // User who owns this expense
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    // Category associated with this expense
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },

    // Expense title
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    // Expense amount
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },

    // Optional category subcategory
    subcategory: {
      type: String,
      trim: true,
      maxlength: 50,
    },

    // Date on which the expense occurred
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },

    // Additional expense details
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    // Payment method
    paymentMethod: {
      type: String,
      enum: [
        'cash',
        'card',
        'upi',
        'bank_transfer',
        'other',
      ],
      default: 'other',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient user-specific expense queries
expenseSchema.index({
  user: 1,
  date: -1,
});

expenseSchema.index({
  user: 1,
  category: 1,
  date: -1,
});

export const Expense = mongoose.model<IExpense>(
  'Expense',
  expenseSchema
);
