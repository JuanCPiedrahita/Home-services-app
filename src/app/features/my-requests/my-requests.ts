import { Component, inject } from '@angular/core';
import { RequestStore } from '../../core/store/request.store';

@Component({
  selector: 'app-my-requests',
  imports: [],
  templateUrl: './my-requests.html',
  styleUrl: './my-requests.css',
})
export class MyRequests {

  requestStore =
    inject(RequestStore);

  constructor() {

    console.log(
      'Solicitudes en MyRequests:',
      this.requestStore.requests()
    );

  }

}