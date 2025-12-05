import { TranslateModule } from '@ngx-translate/core';
import { Component, inject } from '@angular/core';

import {
  SupportedLanguage,
  TranslationSignalsService,
} from '@core/services/translation-signals.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss',
})
export class LanguageSelectorComponent {
  readonly translationService = inject(TranslationSignalsService);

  changeLanguage(language: SupportedLanguage): void {
    this.translationService.changeLanguage(language);
  }
}
