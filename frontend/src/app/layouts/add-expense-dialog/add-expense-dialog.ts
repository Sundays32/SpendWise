import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  MatDatepickerModule
} from '@angular/material/datepicker';
import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { Expense } from '../../entities/Expense';
import { DecimalPipe } from '@angular/common';

interface ExpenseDialogData {
  expense: Expense | null;
}

@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    DecimalPipe
  ],
  providers: [provideNativeDateAdapter()],
  selector: 'app-add-expense-dialog',
  styleUrl: './add-expense-dialog.scss',
  templateUrl: './add-expense-dialog.html',
})
export class AddExpenseDialogComponent {
  private fb = inject(FormBuilder);

  private dialogRef = inject(
    MatDialogRef<AddExpenseDialogComponent>
  );

  public data = inject<ExpenseDialogData>(MAT_DIALOG_DATA);

  public isEditMode = !!this.data?.expense;

  public categories: string[] = [
    'Food',
    'Bike',
    'Groceries',
    'Home',
    'Travel',
    'Healthcare',
    'Entertainment',
    'Others'
  ];

  public paymentMethods: string[] = [
    'UPI',
    'Cash',
    'Credit Card',
    'Debit Card',
    'Net Banking'
  ];

  public expenseForm = this.fb.nonNullable.group({
    amount: [0, [Validators.required, Validators.min(0.01)]],
    date: [new Date(), Validators.required],
    description: ['', Validators.required],
    expenseCategory: ['', Validators.required],
    paymentMethod: ['', Validators.required],
    notes: ['']
  });

  constructor() {
    if (this.data?.expense) {
      const expense = this.data.expense;

      this.expenseForm.patchValue({
        amount: expense.amount,
        date: this.parseDate(expense.date),
        description: expense.description,
        expenseCategory: expense.expenseCategory,
        paymentMethod: expense.paymentMethod
      });
    }
  }

  private parseDate(dateString: string): Date {
    const [day, month, year] = dateString.split('/').map(Number);
    return new Date(year, month - 1, day);
  }

  private formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }

  public closeExpenseDialog(): void {
    this.dialogRef.close();
  }

  public saveExpense(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }

    const formValue = this.expenseForm.getRawValue();

    const expense: Expense = {
      id: this.data?.expense?.id ?? 0,
      amount: formValue.amount,
      date: this.formatDate(formValue.date),
      description: formValue.description.trim(),
      expenseCategory: formValue.expenseCategory,
      paymentMethod: formValue.paymentMethod
    };

    this.dialogRef.close(expense);
  }
}