import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { AstroComponentsModule } from '@astrouxds/angular';
import { Layout } from '../../cards/layout/layout';
import { Typography } from '../../cards/typography/typography';
import { Accessibility } from '../../cards/accessibility/accessibility';

@Component({
  selector: 'app-basics',
  imports: [
    Accessibility,
    AstroComponentsModule, 
    Layout,
    Typography
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './basics.html',
})
export class Basics {
}