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
    { id: 0, categoryName: 'Groceries', categoryDescription: 'Shopping, groceries etc..', categoryIcon: { id: 0, iconName: 'Shopping', matIconName: 'shopping_basket', categoryImage: 'shopping.svg' }, transactionCount: 3 },
    { id: 1, categoryName: 'Food', categoryDescription: 'Swiggy order', categoryIcon: { id: 1, iconName: 'Food', matIconName: 'restaurant', categoryImage: 'restaurant.svg' }, transactionCount: 7 },
    { id: 2, categoryName: 'Maintainance', categoryDescription: 'Car repairs', categoryIcon: { id: 2, iconName: 'Car', matIconName: 'directions_car', categoryImage: 'car.svg' }, transactionCount: 2 },
    { id: 3, categoryName: 'Health and Wellness', categoryDescription: 'Deoderants and meds', categoryIcon: { id: 5, iconName: 'Health', matIconName: 'favorite', categoryImage: 'health.svg' }, transactionCount: 1 },
    { id: 4, categoryName: 'Others', categoryDescription: 'Charity', categoryIcon: { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' }, transactionCount: 5 },
    { id: 3, categoryName: 'Health and Wellness', categoryDescription: 'Deoderants and meds', categoryIcon: { id: 5, iconName: 'Health', matIconName: 'favorite', categoryImage: 'health.svg' }, transactionCount: 1 },
    { id: 4, categoryName: 'Others', categoryDescription: 'Charity', categoryIcon: { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' }, transactionCount: 5 },
    { id: 4, categoryName: 'Others', categoryDescription: 'Charity', categoryIcon: { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' }, transactionCount: 5 },
    { id: 4, categoryName: 'Others', categoryDescription: 'Charity', categoryIcon: { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' }, transactionCount: 5 },
    { id: 4, categoryName: 'Others', categoryDescription: 'Charity', categoryIcon: { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' }, transactionCount: 5 },
    { id: 4, categoryName: 'Others', categoryDescription: 'Charity', categoryIcon: { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' }, transactionCount: 5 },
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
