import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

@Component({
  imports: [MatButtonModule, MatIconModule, MatFormFieldModule, MatLabel, MatDatepickerModule, MatSelectModule, MatPrefix],
  providers: [provideNativeDateAdapter()],
  selector: 'app-add-expense-dialog',
  styleUrl: './add-expense-dialog.scss',
  templateUrl: './add-expense-dialog.html',
})
export class AddExpenseDialogComponent {
  public dialog = inject(MatDialogRef<AddExpenseDialogComponent>)

  public closeExpenseDialog() {
    this.dialog.close();
  }
}