import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ServiceModel } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  getServices(): Observable<ServiceModel[]> {

    return of([
      {
        id: 1,
        nombre: 'Plomería',
        descripcion: 'Reparación de fugas y tuberías',
        precioBase: 50000,
        categoria: 'HOGAR'
      },
      {
        id: 2,
        nombre: 'Electricidad',
        descripcion: 'Instalaciones eléctricas',
        precioBase: 70000,
        categoria: 'HOGAR'
      },
      {
        id: 3,
        nombre: 'Pintura',
        descripcion: 'Pintura interior y exterior',
        precioBase: 80000,
        categoria: 'HOGAR'
      },
      {
        id: 4,
        nombre: 'Jardinería',
        descripcion: 'Mantenimiento de jardines',
        precioBase: 60000,
        categoria: 'HOGAR'
      },
      {
        id: 5,
        nombre: 'Carpinteria',
        descripcion: 'Mantenimiento de Madera',
        precioBase: 80000,
        categoria: 'HOGAR'
      }
    ]);

  }

}