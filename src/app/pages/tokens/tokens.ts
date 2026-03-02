import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { AstroComponentsModule } from '@astrouxds/angular';

@Component({
  selector: 'app-tokens',
  imports: [AstroComponentsModule ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './tokens.html',
})
export class Tokens {
}