import { Injectable, inject, signal, computed, effect } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export const SUPPORTED_LANGUAGES = ['es', 'en', 'pt'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export interface LanguageOption {
  code: SupportedLanguage;
  flag: string;
  name: string;
  nativeName: string;
}

@Injectable({
  providedIn: 'root',
})
export class TranslationSignalsService {
  private readonly translateService = inject(TranslateService);

  // Signals for reactive state management
  private readonly _currentLang = signal<SupportedLanguage>('es');
  private readonly _isLoading = signal<boolean>(false);

  // Available languages as a computed signal (updates on language change)
  readonly availableLanguages = computed(() =>
    SUPPORTED_LANGUAGES.map((code) => ({
      code,
      name: this.translateService.instant(`language.${code}`),
      flag: code === 'es' ? '🇪🇸' : code === 'en' ? '🇺🇸' : code === 'pt' ? '🇵🇹' : '',
      nativeName: this.translateService.instant(`language.${code}`),
    }))
  );

  // Public readonly signals
  readonly currentLang = this._currentLang.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  constructor() {
    // Synchronize with TranslateService on startup
    const currentLang = this.translateService.currentLang as SupportedLanguage;
    if (currentLang && this.isValidLanguage(currentLang)) {
      this._currentLang.set(currentLang);
    }

    // Effect to keep the signal synchronized with TranslateService
    effect(() => {
      const langChange = this.translateService.onLangChange.subscribe((change) => {
        if (change && this.isValidLanguage(change.lang)) {
          this._currentLang.set(change.lang as SupportedLanguage);
          this._isLoading.set(false);
        }
      });
    });
  }

  /**
   * Cambia el idioma actual
   */
  changeLanguage(language: SupportedLanguage): void {
    if (this.isValidLanguage(language) && language !== this._currentLang()) {
      this._isLoading.set(true);

      this.translateService.use(language).subscribe({
        next: () => {
          this._currentLang.set(language);
          this._isLoading.set(false);
          this.storeLanguage(language);
        },
        error: (error) => {
          console.error('Error changing language:', error);
          this._isLoading.set(false);
        },
      });
    }
  }

  /**
   * Obtiene una traducción como signal reactivo
   */
  translateSignal(key: string, params?: any) {
    return computed(() => {
      // Force reactivity by listening to language changes
      this._currentLang();
      return this.translateService.instant(key, params);
    });
  }

  /**
   * Verifica si un idioma está soportado
   */
  private isValidLanguage(language: string): language is SupportedLanguage {
    return SUPPORTED_LANGUAGES.includes(language as SupportedLanguage);
  }

  /**
   * Guarda el idioma en localStorage
   */
  private storeLanguage(language: SupportedLanguage): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('app-language', language);
    }
  }
}
