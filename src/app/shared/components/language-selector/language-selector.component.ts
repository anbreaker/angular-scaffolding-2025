import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import {
  TranslationSignalsService,
  SupportedLanguage,
} from '@core/services/translation-signals.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss',
})
export class LanguageSelectorComponent {
  readonly translationService = inject(TranslationSignalsService);

  changeLanguage(language: SupportedLanguage): void {
    this.translationService.changeLanguage(language);
  }
}
