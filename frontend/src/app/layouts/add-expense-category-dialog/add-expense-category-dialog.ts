
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import { Category, CategoryIcon } from '../../entities/Category';

interface CategoryDialogData {
  category: Category | null;
}

@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule
  ],
  selector: 'app-add-expense-category-dialog',
  styleUrl: './add-expense-category-dialog.scss',
  templateUrl: './add-expense-category-dialog.html',
})
export class AddExpenseCategoryDialogComponent {

  private fb = inject(FormBuilder);

  private dialogRef = inject(
    MatDialogRef<AddExpenseCategoryDialogComponent>
  );

  public data = inject<CategoryDialogData>(MAT_DIALOG_DATA);

  public editingCategory = this.data?.category ?? null;

  public isEditMode = !!this.data?.category;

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

  public selectedCategoryIcon: CategoryIcon =
    this.data?.category?.categoryIcon ?? this.iconsList[0];

  public categoryForm = this.fb.nonNullable.group({
    categoryName: ['', Validators.required],
    categoryDescription: ['']
  });

  constructor() {
    if (this.data?.category) {
      this.categoryForm.patchValue({
        categoryName: this.data.category.categoryName,
        categoryDescription: this.data.category.categoryDescription
      });
    }
  }

  public selectCategory(id: number): void {
    const selectedIcon = this.iconsList.find(icon => icon.id === id);

    if (selectedIcon) {
      this.selectedCategoryIcon = selectedIcon;
    }
  }

  public closeExpenseCategoryDialog(): void {
    this.dialogRef.close();
  }

  public saveCategory(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    const category: Category = {
      id: this.editingCategory?.id ?? 0,
      categoryName: this.categoryForm.controls.categoryName.value.trim(),
      categoryDescription:
        this.categoryForm.controls.categoryDescription.value.trim(),
      categoryIcon: this.selectedCategoryIcon
    };

    this.dialogRef.close(category);
  }
}
