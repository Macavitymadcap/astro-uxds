import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { AstroComponentsModule } from '@astrouxds/angular';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [AstroComponentsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {}