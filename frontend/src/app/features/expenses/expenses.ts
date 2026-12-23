import { Component, inject, ViewChild, AfterViewInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Expense } from '../../entities/Expense';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { AddExpenseDialogComponent } from '../../layouts/add-expense-dialog/add-expense-dialog';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSortModule,
    DecimalPipe
  ],
  selector: 'app-expenses',
  styleUrl: './expenses.scss',
  templateUrl: './expenses.html',
})
export class Expenses implements AfterViewInit {
  public expensesData: Expense[] = [
    { id: 1, description: 'Grocery shopping', date: '14/12/2026', expenseCategory: 'Food', amount: 850, paymentMethod: 'UPI' },
    { id: 2, description: 'Bike fuel', date: '13/12/2026', expenseCategory: 'Bike', amount: 500, paymentMethod: 'Cash' },
    { id: 3, description: 'Lunch', date: '12/12/2026', expenseCategory: 'Food', amount: 250, paymentMethod: 'UPI' },
    { id: 4, description: 'Bike service', date: '11/12/2026', expenseCategory: 'Bike', amount: 1200, paymentMethod: 'Credit Card' },
    { id: 5, description: 'Electricity bill', date: '10/12/2026', expenseCategory: 'Home', amount: 1500, paymentMethod: 'Net Banking' },
  ];

  public displayedColumns: string[] = [
    'date',
    'description',
    'expenseCategory',
    'paymentMethod',
    'amount',
    'actions'
  ];

  public dataSource = new MatTableDataSource<Expense>(this.expensesData);
  public dialog = inject(MatDialog);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  public applyFilter(event: Event): void {
    const filterText = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterText.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public openAddExpenseDialog(expense?: Expense): void {
    const dialogRef = this.dialog.open(AddExpenseDialogComponent, {
    width: 'min(900px, calc(100vw - 32px))',
    maxWidth: 'calc(100vw - 32px)',
    maxHeight: 'calc(100vh - 48px)',
    autoFocus: false,
    panelClass: 'expense-dialog-panel',
    disableClose: true,
    data: {
        expense: expense ?? null
    }
});

    dialogRef.afterClosed().subscribe((result: Expense | undefined) => {
      if (!result) {
        return;
      }

      if (expense) {
        // Update existing expense
        this.expensesData = this.expensesData.map(item =>
          item.id === expense.id
            ? { ...result, id: expense.id }
            : item
        );
      } else {
        // Add new expense
        const newExpense: Expense = {
          ...result,
          id: this.getNextExpenseId()
        };

        this.expensesData = [newExpense, ...this.expensesData];
      }

      this.dataSource.data = [...this.expensesData];
    });
  }

  public deleteExpense(expense: Expense): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${expense.description}"?`
    );

    if (!confirmed) {
      return;
    }

    this.expensesData = this.expensesData.filter(
      item => item.id !== expense.id
    );

    this.dataSource.data = [...this.expensesData];
  }

  private getNextExpenseId(): number {
    return this.expensesData.length
      ? Math.max(...this.expensesData.map(item => item.id)) + 1
      : 1;
  }
}