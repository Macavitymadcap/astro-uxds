import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  signal
} from '@angular/core';
import { AstroComponentsModule, RuxAccordionItem } from '@astrouxds/angular';
import { TypographyTable, type TypographyRow } from '../../components/typography-table/typography-table';

@Component({
  selector: 'app-typography',
  standalone: true,
  imports: [AstroComponentsModule, RuxAccordionItem, TypographyTable],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './typography.html',
  styleUrls: ['./typography.css']
})
export class Typography {

  // Default preview text
  previewText = signal('The quick brown fox jumps over the lazy dog.');

  // Track selected typography style
  selectedStyle = signal<string>('rux-display-1');

  displayRows: TypographyRow[] = [
    { 
      style: 'Display 1', 
      weight: 'Light (300)', 
      fontSize: '3.75 rem (60 px)', 
      spacing: '-0.50', 
      lineHeight: '4.375 rem (70 px)', 
      className: 'rux-display-1', 
      identifier: 'display-1' 
    },
    { 
      style: 'Display 2', 
      weight: 'Regular (400)', 
      fontSize: '3 rem (48 px)', 
      spacing: '0.00', 
      lineHeight: '3.5 rem (56 px)', 
      className: 'rux-display-2', 
      identifier: 'display-2' 
    },
  ];

  headingRows: TypographyRow[] = [
    { 
      style: 'Heading 1',
      weight: 'Regular (400)', 
      fontSize: '2.125 rem (34 px)', 
      spacing: '0.25', 
      lineHeight: '2.5 rem (40 px)', 
      className: 'rux-heading-1', 
      identifier: 'heading-1' 
    },
    { 
      style: 'Heading 1 Bold',
      weight: 'Bold (700)', 
      fontSize: '2.125 rem (34 px)', 
      spacing: '0.25', 
      lineHeight: '2 rem (32 px)', 
      className: 'rux-heading-1-bold', 
      identifier: 'heading-1-bold' 
    },
    { 
      style: 'Heading 2',
      weight: 'Regular (400)', 
      fontSize: '1.5 rem (24 px)', 
      spacing: '0.00', 
      lineHeight: '1.75 rem (28 px)', 
      className: 'rux-heading-2', 
      identifier: 'heading-2' 
    },
    { 
      style: 'Heading 3',
      weight: 'Medium (500)', 
      fontSize: '1.25 rem (20 px)', 
      spacing: '0.15', 
      lineHeight: '1.5 rem (24 px)', 
      className: 'rux-heading-3', 
      identifier: 'heading-3' 
    },
    { 
      style: 'Heading 4',
      weight: 'Light (300)', 
      fontSize: '1.25 rem (20 px)', 
      spacing: '0.15', 
      lineHeight: '1.5 rem (24 px)', 
      className: 'rux-heading-4', 
      identifier: 'heading-4' 
    },
    { 
      style: 'Heading 5',
      weight: 'Regular (400)', 
      fontSize: '1.125 rem (18 px)', 
      spacing: '0.00', 
      lineHeight: '1.5 rem (24 px)', 
      className: 'rux-heading-5', 
      identifier: 'heading-5' 
    },
    { 
      style: 'Heading 6',
      weight: 'Light (300)', 
      fontSize: '1.125 rem (18 px)', 
      spacing: '0.00', 
      lineHeight: '1.5 rem (24 px)', 
      className: 'rux-heading-6', 
      identifier: 'heading-6' 
    },
  ];

  bodyRows: TypographyRow[] = [
    { 
      style: 'Body 1',
      weight: 'Regular (400)', 
      fontSize: '1 rem (16 px)', 
      spacing: '0.50', 
      lineHeight: '1.5 rem (24 px)', 
      className: 'rux-body-1', 
      identifier: 'body-1' 
    },
    { 
      style: 'Body 1 Bold',
      weight: 'Bold (700)', 
      fontSize: '1 rem (16 px)', 
      spacing: '0.50', 
      lineHeight: '1.5 rem (24 px)', 
      className: 'rux-body-1-bold', 
      identifier: 'body-1-bold' 
    },
    { 
      style: 'Body 2',
      weight: 'Regular (400)', 
      fontSize: '0.875 rem (14 px)', 
      spacing: '0.50', 
      lineHeight: '1.25 rem (20 px)', 
      className: 'rux-body-2', 
      identifier: 'body-2' 
    },
    { 
      style: 'Body 2 Bold',
      weight: 'Bold (700)', 
      fontSize: '0.875 rem (14 px)', 
      spacing: '0.50', 
      lineHeight: '1.25 rem (20 px)', 
      className: 'rux-body-2-bold', 
      identifier: 'body-2-bold' 
    },
    { 
      style: 'Body 3',
      weight: 'Regular (400)', 
      fontSize: '0.75 rem (12 px)', 
      spacing: '0.00', 
      lineHeight: '1 rem (16 px)', 
      className: 'rux-body-3', 
      identifier: 'body-3' 
    },
    { 
      style: 'Body 3 Bold',
      weight: 'Bold (700)', 
      fontSize: '0.75 rem (12 px)', 
      spacing: '0.00', 
      lineHeight: '1 rem (16 px)', 
      className: 'rux-body-3-bold', 
      identifier: 'body-3-bold' 
    },
    { 
      style: 'Control Body 1',
      weight: 'Regular (400)', 
      fontSize: '1 rem (16 px)', 
      spacing: '0.50', 
      lineHeight: '1.25 rem (20 px)', 
      className: 'rux-control-body-1', 
      identifier: 'control-body-1' 
    },
    { 
      style: 'Control Body 1 Bold',
      weight: 'Bold (700)', 
      fontSize: '1 rem (16 px)', 
      spacing: '0.50', 
      lineHeight: '1.25 rem (20 px)', 
      className: 'rux-control-body-1-bold', 
      identifier: 'control-body-1-bold' 
    },
  ];

  selectStyle(style: string) {
    this.selectedStyle.set(style);
  }
}