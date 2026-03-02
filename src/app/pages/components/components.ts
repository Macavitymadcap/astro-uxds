import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { AstroComponentsModule } from '@astrouxds/angular';

@Component({
  selector: 'app-components',
  imports: [AstroComponentsModule ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './components.html',
})
export class Components {
}