import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';
import { Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthStore } from '../../../core/store/auth.store';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  authStore = inject(AuthStore);

  cargando = signal(false);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  login() {

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const email =
    this.form.controls.email.value ?? '';

  const password =
    this.form.controls.password.value ?? '';

  this.authService
    .login(email, password)
   .subscribe((user: User) => {
    
      this.authStore.login(user);
      this.router.navigate(['/dashboard']);

      console.log('Usuario autenticado');

    });

}

  }
