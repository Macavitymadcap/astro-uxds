import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  signal,
} from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { AstroComponentsModule } from '@astrouxds/angular';

/**
 * ThemeToggle
 *
 * This component uses an Angular signal (`theme`) to hold the current
 * theme value (`'light'` or `'dark'`). When the signal changes, an `effect`
 * runs and applies the appropriate theme class on the root document
 * element (`<html>`), updating Astro UXDS design token based styling at runtime.
 *
 * You can control the theme via an Astro switch (`rux-switch`) or any other UI.
 */
@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [AstroComponentsModule, TitleCasePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './theme-toggle.html',
  styleUrls: ['./theme-toggle.css']
})
export class ThemeToggle {
  // ❗ Angular signal to hold current theme
  theme = signal<'light' | 'dark'>('dark');

  constructor() {
    // 🌗 Effect: runs whenever `theme()` changes
    effect(() => {
      const current = this.theme();
      // Apply class to <html> to switch Astro UXDS theme tokens
      document.documentElement.classList.toggle('light-theme', current === 'light');
      document.documentElement.classList.toggle('dark-theme', current === 'dark');
    });
  }

  toggleTheme() {
    this.theme.set(this.theme() === 'light' ? 'dark' : 'light');
  }
}