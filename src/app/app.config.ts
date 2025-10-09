import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { firstValueFrom } from 'rxjs';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(withInterceptorsFromDi()),

    // @ngx-translate configuration
    provideTranslateService({
      fallbackLang: 'es',
      loader: provideTranslateHttpLoader({
        prefix: './assets/i18n/',
        suffix: '.json',
      }),
    }),

    // Efficiently preload only the initial language
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      const storedLang = localStorage.getItem('app-language');
      const browserLang = translate.getBrowserLang();
      const supportedLangs = ['es', 'en', 'pt'];

      let langToUse = 'es';
      if (storedLang && supportedLangs.includes(storedLang)) {
        langToUse = storedLang;
      } else if (browserLang && supportedLangs.includes(browserLang)) {
        langToUse = browserLang;
      }

      // Only preload the language that will be used
      return firstValueFrom(translate.use(langToUse));
    }),

    provideRouter(routes),
  ],
};
