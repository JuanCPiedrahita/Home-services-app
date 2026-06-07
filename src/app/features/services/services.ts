import { Component, OnInit, inject } from '@angular/core';

import { ServiceService } from '../../core/services/service.service';
import { ServicesStore } from '../../core/store/services.store';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
@Component({
  selector: 'app-services',
  imports: [MatCardModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services implements OnInit {

  private serviceService =
    inject(ServiceService);

  servicesStore =
    inject(ServicesStore);
    private router = inject(Router);

  ngOnInit(): void {

    this.serviceService
      .getServices()
      .subscribe(services => {

        this.servicesStore
          .setServices(services);

      });

  }

  solicitarServicio(id: number) {

  console.log('Click en servicio:', id);

  this.router.navigate([
    '/request-service',
    id
  ]);
}
}

   // solicitarServicio(id: number) {

  //this.router.navigate([
  //  '/request-service',
  //  id
 // ]);

//}

//}
