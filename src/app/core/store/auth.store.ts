import { Injectable, computed, signal } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthStore {

  private userSignal =
    signal<User | null>(null);

  user =
    this.userSignal.asReadonly();

  autenticado =
    computed(() => !!this.user());

  login(user: User) {

    this.userSignal.set(user);

  }

  logout() {

    this.userSignal.set(null);

  }

}