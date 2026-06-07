import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(
    email: string,
    password: string
  ): Observable<User> {

    const user: User = {
      id: 1,
      nombre: 'Juan',
      apellido: 'Piedrahita',
      email,
      telefono: '3001234567',
      rol: 'CLIENTE'
    };

    return of(user);
  }
}