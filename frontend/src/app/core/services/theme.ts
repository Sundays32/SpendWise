
import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly currentTheme = signal<Theme>('light');

  readonly theme = this.currentTheme.asReadonly();

  constructor() {
    const savedTheme = localStorage.getItem('spendwise-theme');

    const theme: Theme =
      savedTheme === 'dark' ? 'dark' : 'light';

    this.setTheme(theme);
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    localStorage.setItem('spendwise-theme', theme);
  }

  toggleTheme(): void {
    this.setTheme(
      this.currentTheme() === 'light' ? 'dark' : 'light'
    );
  }
}
