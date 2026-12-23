import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AddExpenseCategoryDialogComponent } from '../../layouts/add-expense-category-dialog/add-expense-category-dialog';
import { MatLabel } from '@angular/material/form-field';
import { Category, CategoryExtended } from '../../entities/Category';

@Component({
  imports: [MatButtonModule, MatIconModule, MatLabel],
  selector: 'app-categories',
  styleUrl: './categories.scss',
  templateUrl: './categories.html',
})
export class Categories {

  public dialog = inject(MatDialog);
  public categoryList = signal<CategoryExtended[]>([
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
  ]);


  public openAddCategoriesDialog(category?: CategoryExtended): void {
    const dialogRef = this.dialog.open(AddExpenseCategoryDialogComponent, {
      width: '50vw',
      height: '80vh',
      maxWidth: 'unset',
      disableClose: true,
      data: {
        category: category ?? null
      }
    });

    dialogRef.afterClosed().subscribe((result: Category | undefined) => {
      if (!result) return;

      if (category) {
        // UPDATE
        this.categoryList.update(categories =>
          categories.map(item =>
            item.id === category.id
              ? {
                ...result,
                id: category.id,
                transactionCount: category.transactionCount
              }
              : item
          )
        );
      } else {
        // CREATE
        const newCategory: CategoryExtended = {
          ...result,
          id: this.getNextCategoryId(),
          transactionCount: 0
        };

        this.categoryList.update(categories => [
          ...categories,
          newCategory
        ]);
      }
    });
  }

  private getNextCategoryId(): number {
    const categories = this.categoryList();

    return categories.length
      ? Math.max(...categories.map(category => category.id)) + 1
      : 1;
  }

  public deleteCategory(category: CategoryExtended): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.categoryName}"?`
    );

    if (!confirmed) return;

    this.categoryList.update(categories =>
      categories.filter(item => item.id !== category.id)
    );
  }
}
