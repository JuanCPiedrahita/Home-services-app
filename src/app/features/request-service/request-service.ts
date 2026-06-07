import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { RequestStore } from '../../core/store/request.store';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-request-service',
  imports: [ReactiveFormsModule],
  templateUrl: './request-service.html',
  styleUrl: './request-service.css',
})
export class RequestServiceComponent {

  private fb = inject(FormBuilder);

  private requestStore =
    inject(RequestStore);

    private route = inject(ActivatedRoute);

    serviceId = 0;

    constructor() {

  this.serviceId =
    Number(
      this.route.snapshot.paramMap.get('id')
    );

  console.log(
    'Servicio recibido:',
    this.serviceId
  );

}

  form = this.fb.group({

    nombreCliente: [
      '',
      [Validators.required]
    ],

    telefono: [
      '',
      [Validators.required]
    ],

    direccion: [
      '',
      [Validators.required]
    ],

    fechaVisita: [
      '',
      [Validators.required]
    ],

    observaciones: ['']

  });

  guardarSolicitud() {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    this.requestStore.addRequest({

      id: Date.now(),

      servicioId: 1,

      nombreCliente:
        this.form.controls.nombreCliente.value ?? '',

      telefono:
        this.form.controls.telefono.value ?? '',

      direccion:
        this.form.controls.direccion.value ?? '',

      fechaVisita:
        this.form.controls.fechaVisita.value ?? '',

      observaciones:
        this.form.controls.observaciones.value ?? '',

      estado: 'PENDIENTE'

    });

    console.log(
  'Solicitudes almacenadas:',
  this.requestStore.requests()
);


    alert('Solicitud creada correctamente');

    this.form.reset();

  }
  

}
