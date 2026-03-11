import { Injectable, signal } from '@angular/core';

export type AvaiLableLocale = 'es' | 'fr' | 'en';

@Injectable({providedIn: 'root'})
export class LocalService {
    private currentLocale = signal<AvaiLableLocale>('es');

    constructor() {
        this.currentLocale.set(
            (localStorage.getItem('locale') as AvaiLableLocale) ?? 'es'
        )
    }

    get getLocale(){
        return this.currentLocale();
    }

    changeLocale(locale: AvaiLableLocale) {
        localStorage.setItem('locale',locale);
        this.currentLocale.set(locale);
        window.location.reload();
    }
    
}
