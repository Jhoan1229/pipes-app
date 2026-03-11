import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { LocalService } from '../services/locale.service';
import { Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { AvaiLableLocale } from '../services/locale.service'; // Ensure AvaiLableLocale is correctly exported and defined

@Component({
  selector: 'app-basic-pages',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe], 
  templateUrl: './basic-page.component.html',
})
export default class BasicPagesComponent {
  
  localeService = inject(LocalService);
  currentLocale = signal(inject(LOCALE_ID));

  nameLower = signal('jhoan');
  nameUpper = signal('JHOAN');
  fullName = signal('JhOan CaRRasCo');

  customDate = signal(new Date());

  tickingDateEffect = effect((onCleanup) => {
    const interval = setInterval(() => {
      this.customDate.set(new Date());
    }, 1000);

    onCleanup(() => {
      clearInterval(interval);
    });
  });

  changeLocale(locale: AvaiLableLocale) { // Ensure the parameter type matches the expected type
    console.log({locale});
    this.localeService.changeLocale(locale);
  }

}
