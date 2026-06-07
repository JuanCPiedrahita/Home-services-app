import { Injectable, signal } from '@angular/core';
import { ServiceRequest } from '../models/service-request.model';

@Injectable({
  providedIn: 'root'
})
export class RequestStore {

  private requestsSignal =
    signal<ServiceRequest[]>([]);

  requests =
    this.requestsSignal.asReadonly();

  addRequest(
    request: ServiceRequest
  ) {

    this.requestsSignal.update(
      requests => [...requests, request]
    );

  }

}