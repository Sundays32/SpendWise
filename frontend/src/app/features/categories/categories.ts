import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { AddExpenseCategoryDialogComponent } from '../../layouts/add-expense-category-dialog/add-expense-category-dialog';
import { MatLabel } from '@angular/material/form-field';
import { Category, CategoryExtended } from '../../entities/Category';

@Component({
  imports: [MatButtonModule, MatIcon, MatLabel],
  selector: 'app-categories',
  styleUrl: './categories.scss',
  templateUrl: './categories.html',
})
export class Categories {

  public dialog = inject(MatDialog);
  public categoryList: CategoryExtended[] = [
    {
      id: 1,
      categoryName: 'Groceries',
      categoryDescription: 'Shopping and groceries',
      categoryIcon: {
        id: 1,
        iconName: 'Shopping',
        matIconName: 'shopping_basket',
        categoryImage: 'shopping.svg'
      },
      transactionCount: 3
    },
    {
      id: 2,
      categoryName: 'Food',
      categoryDescription: 'Restaurants and food orders',
      categoryIcon: {
        id: 2,
        iconName: 'Food',
        matIconName: 'restaurant',
        categoryImage: 'restaurant.svg'
      },
      transactionCount: 7
    },
    {
      id: 3,
      categoryName: 'Vehicle Maintenance',
      categoryDescription: 'Bike and car maintenance',
      categoryIcon: {
        id: 3,
        iconName: 'Car',
        matIconName: 'directions_car',
        categoryImage: 'car.svg'
      },
      transactionCount: 2
    },
    {
      id: 4,
      categoryName: 'Healthcare',
      categoryDescription: 'Medical and wellness expenses',
      categoryIcon: {
        id: 4,
        iconName: 'Health',
        matIconName: 'favorite',
        categoryImage: 'health.svg'
      },
      transactionCount: 1
    }
  ];


  public openAddCategoriesDialog() {
    const dialogRef = this.dialog.open(AddExpenseCategoryDialogComponent, {
      width: '50vw',
      height: '80vh',
      maxWidth: 'unset',
      disableClose: true
    });
  }
}
