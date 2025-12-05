import { provideTranslateService, TranslateLoader, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';
import { provideHttpClient } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';
import { routes } from './app.routes';

class MockTranslateLoader implements TranslateLoader {
  getTranslation(): ReturnType<TranslateLoader['getTranslation']> {
    return of({
      'app.title': 'Angular Scaffolding 2025',
      'app.description': 'Modern Angular application',
      'app.welcome': 'Welcome!',
      'navigation.home': 'Home',
      'navigation.about': 'About',
      'navigation.contact': 'Contact',
      'navigation.dashboard': 'Dashboard',
      'buttons.save': 'Save',
      'buttons.cancel': 'Cancel',
      'buttons.delete': 'Delete',
    });
  }
}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideRouter(routes),
        provideTranslateService({
          fallbackLang: 'es',
          loader: {
            provide: TranslateLoader,
            useClass: MockTranslateLoader,
          },
        }),
      ],
    }).compileComponents();

    // Initialize translations
    const translate = TestBed.inject(TranslateService);
    translate.use('es');
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const h1Text = compiled.querySelector('h1')?.textContent?.trim();
    expect(h1Text).toBe('Angular Scaffolding 2025');
  });
});
