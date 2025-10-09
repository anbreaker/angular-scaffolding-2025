import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { LanguageSelectorComponent } from '@shared/components/language-selector/language-selector.component';
import { TranslationSignalsService } from '@core/services/translation-signals.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslateModule, LanguageSelectorComponent],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly translationService = inject(TranslationSignalsService);

  // Reactive signals for main translations
  readonly appTitle = this.translationService.translateSignal('app.title');
  readonly appDescription = this.translationService.translateSignal('app.description');
  readonly welcomeMessage = this.translationService.translateSignal('app.welcome');
}
