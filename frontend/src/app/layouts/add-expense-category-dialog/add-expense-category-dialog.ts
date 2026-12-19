import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { Category, CategoryIcon } from '../../entities/Category';

@Component({
  imports: [MatButtonModule, MatIconModule, MatFormFieldModule, MatLabel, MatDatepickerModule, MatSelectModule],
  providers: [provideNativeDateAdapter()],
  selector: 'app-add-expense-category-dialog',
  styleUrl: './add-expense-category-dialog.scss',
  templateUrl: './add-expense-category-dialog.html',
})
export class AddExpenseCategoryDialogComponent {
  public dialog = inject(MatDialogRef<AddExpenseCategoryDialogComponent>);
  public iconsList: CategoryIcon[] = [
    { id: 0, iconName: 'Shopping', matIconName: 'shopping_basket', categoryImage: 'shopping.svg' },
    { id: 1, iconName: 'Food', matIconName: 'restaurant', categoryImage: 'restaurant.svg' },
    { id: 2, iconName: 'Car', matIconName: 'directions_car', categoryImage: 'car.svg' },
    { id: 3, iconName: 'Bike', matIconName: 'motorcycle', categoryImage: 'bike.svg' },
    { id: 4, iconName: 'Travel', matIconName: 'flight', categoryImage: 'flight.svg' },
    { id: 5, iconName: 'Health', matIconName: 'favorite', categoryImage: 'health.svg' },
    { id: 6, iconName: 'Entertainment', matIconName: 'card_giftcard', categoryImage: 'gift.svg' },
    { id: 7, iconName: 'Home', matIconName: 'home', categoryImage: 'home.svg' },
    { id: 8, iconName: 'Others', matIconName: 'more_horiz', categoryImage: 'others.svg' },
  ];
  public selectedCategory: Category = { id: 0, categoryName: 'Groceries', categoryDescription: 'Shopping, groceries etc..', categoryIcon: { id: 0, iconName: 'Shopping', matIconName: 'shopping_basket', categoryImage: 'shopping.svg' } };
  public selectedCategoryIcon: CategoryIcon = { id: 0, iconName: 'Shopping', matIconName: 'shopping_basket', categoryImage: 'shopping.svg' };

  public closeExpenseCategoryDialog() {
    this.dialog.close();
  }

  public selectCategory(id: number) {
    this.selectedCategoryIcon = this.iconsList.find((cat: CategoryIcon) => cat.id === id)!;
    console.log(this.selectedCategoryIcon)
  }
}