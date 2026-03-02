import {
  Component,
  Input,
  CUSTOM_ELEMENTS_SCHEMA,
  Signal
} from '@angular/core';
import { AstroComponentsModule } from '@astrouxds/angular';

export interface TypographyRow {
  style: string;
  weight: string;
  fontSize: string;
  spacing: string;
  lineHeight: string;
  className: string;
  identifier: string;
}

@Component({
  selector: 'app-typography-table',
  standalone: true,
  imports: [AstroComponentsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './typography-table.html',
  styleUrls: ['./typography-table.css']
})
export class TypographyTable {

  @Input({ required: true })
  rows!: TypographyRow[];

  @Input({ required: true })
  selectedStyle!: Signal<string>;

  @Input({ required: true })
  selectStyle!: (style: string) => void;
}