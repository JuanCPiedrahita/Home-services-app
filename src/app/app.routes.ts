import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.Login)
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  {
  path: 'services',
  loadComponent: () =>
    import('./features/services/services')
      .then(m => m.Services)
},
{
  path: 'request-service/:id',
  loadComponent: () =>
    import('./features/request-service/request-service')
      .then(m => m.RequestServiceComponent)
},
{
  path: 'my-requests',
  loadComponent: () =>
    import('./features/my-requests/my-requests')
      .then(m => m.MyRequests)
}

];