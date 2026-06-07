import { Injectable, signal } from '@angular/core';
import { ServiceModel } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServicesStore {

  private servicesSignal =
    signal<ServiceModel[]>([]);

  services =
    this.servicesSignal.asReadonly();

  setServices(
    services: ServiceModel[]
  ) {
    this.servicesSignal.set(services);
  }

}