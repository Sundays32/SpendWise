import { Component, inject, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Expense } from '../../entities/Expense';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { AddExpenseDialogComponent } from '../../layouts/add-expense-dialog/add-expense-dialog';

@Component({
  imports: [MatButtonModule, MatIcon, MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, MatSortModule],
  selector: 'app-expenses',
  styleUrl: './expenses.scss',
  templateUrl: './expenses.html',
})
export class Expenses {
  public expensesData: Expense[] = [
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test1', date: "14/12/2026", expenseCategory: "Food", amount: 100, paymentMethod: "UPI" },
    { id: 0, description: 'Test2', date: "14/12/2026", expenseCategory: "Bike", amount: 100, paymentMethod: "UPI" },
  ];
  public displayedColumns: string[] = ["date", "description", "expenseCategory", "paymentMethod", "amount"];
  public dataSource = new MatTableDataSource<Expense>(this.expensesData);
  public dialog = inject(MatDialog);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  public applyFilter(event: Event) {
    const filterText = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterText.trim().toLowerCase();
  }

  public openAddExpenseDialog() {
    const dialogRef = this.dialog.open(AddExpenseDialogComponent, {
      width: '50vw',
      height: '80vh',
      maxWidth: 'unset',
      disableClose: true
    });
  }

}
