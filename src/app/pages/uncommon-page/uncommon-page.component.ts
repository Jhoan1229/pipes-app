import {  Component, signal } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Jhoan Carrasco',
  gender: 'male',
  age: 26,
  address: 'Calle Falsa 123',
}
const client2 = {
  name: 'Crisangel Cordero',
  gender: 'female',
  age: 23,
  address: 'San Cristobal 456',
}

@Component({
  selector: 'app-uncommon-page',
  imports: [
    CardComponent,
    I18nSelectPipe,
      I18nPluralPipe,
      SlicePipe,
        JsonPipe,
        UpperCasePipe,
          KeyValuePipe,
          TitleCasePipe,
        AsyncPipe],
  templateUrl: './uncommon-page.component.html',

})
export default class UncommonPageComponent { 

  //i18n Select
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  }

  changeCliente() {
    if (this.client() == client1) {
      this.client.set(client2);
      return;
    }

    this.client.set(client1);
  }

  //i18n Plural
  clientMap = signal({
    '=0': 'no tenemos ningun cliente esperando.',
    '=1': 'tenemos un cliente esperando.',
    '=2': 'tenemos 2 clientes esperando.',
    other: 'tenemos # clientes esperando.',
  })

  clients = signal([
    'Jhoan',
    'Juana',
    'Margot',
    'Sonia',
    'Manuel',
    'Anita',
    'Brayan',
  ]);

  deleteClient() {
    this.clients.update((prev) => prev.slice(1));
  };

  //KeyValue Pipe
  profile = {
    name: 'Jhoan Carrasco',
    age: 26,
    address: 'Calle Falsa 123',
    hobby: 'Aprender Angular',
  };

  // Async Pipe

  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      //resolve('Tenemos data de la promesa');
      console.log('Promesa finalizada');
    }, 3500);
  });

  myObservableTimer = interval(2000).pipe(
    map((value) => value + 1),
    tap((value) => console.log('tap', value))
  );

}
