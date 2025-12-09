import { Routes } from '@angular/router';
import { EmptyLayoutComponent } from './empty-layout.component';

export const EMPTY_ROUTES: Routes = [
  {
    path: '',
    component: EmptyLayoutComponent,
    children: [      
      {
        path: 'login',
        loadComponent: () =>
          import('../../pages/login/login.component')
            .then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('../../pages/register/register.component')
            .then(m => m.RegisterComponent)
      }
    ]
  }
];
