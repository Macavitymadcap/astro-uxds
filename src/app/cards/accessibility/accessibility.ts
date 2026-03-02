import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
  signal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AstroComponentsModule } from '@astrouxds/angular';

@Component({
  selector: 'app-accessibility',
  standalone: true,
  imports: [FormsModule, AstroComponentsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './accessibility.html',
  styleUrls: ['./accessibility.css']
})
export class Accessibility {

  // Default token-based colors
  foreground = signal('#FFFFFF');
  background = signal('#1F2A37');

  sampleText = signal('Accessible systems are predictable, perceivable, and operable.');

  // --- WCAG Contrast Calculation ---

  private luminance(hex: string): number {
    const rgb = hex.replace('#', '').match(/.{2}/g)?.map(x => Number.parseInt(x, 16) / 255) || [0,0,0];

    const adjusted = rgb.map(c =>
      c <= 0.03928
        ? c / 12.92
        : Math.pow((c + 0.055) / 1.055, 2.4)
    );

    return 0.2126 * adjusted[0] + 0.7152 * adjusted[1] + 0.0722 * adjusted[2];
  }

  contrastRatio = computed(() => {
    const L1 = this.luminance(this.foreground());
    const L2 = this.luminance(this.background());
    const lighter = Math.max(L1, L2);
    const darker = Math.min(L1, L2);
    return ((lighter + 0.05) / (darker + 0.05)).toFixed(2);
  });

  wcagLevel = computed(() => {
    const ratio = Number.parseFloat(this.contrastRatio());
    if (ratio >= 7) return 'AAA';
    if (ratio >= 4.5) return 'AA';
    if (ratio >= 3) return 'AA Large';
    return 'Fail';
  });

}