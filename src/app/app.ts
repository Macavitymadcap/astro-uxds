import { CUSTOM_ELEMENTS_SCHEMA, Component, signal } from '@angular/core';
import { AstroComponentsModule, RuxTab } from '@astrouxds/angular';
import { Basics } from './pages/basics/basics';
import { Components } from './pages/components/components';
import { Tokens } from './pages/tokens/tokens';
import { ThemeToggle } from './components/theme-toggle/theme-toggle';

type Tab = 'basics' | 'tokens' | 'components';

@Component({
  selector: 'app-root',
  imports: [AstroComponentsModule, Basics, Components, RuxTab, ThemeToggle, Tokens],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activeTab = signal<Tab>('basics');

  onSelect(tab: Tab) {
    this.activeTab.set(tab)
  }
}
