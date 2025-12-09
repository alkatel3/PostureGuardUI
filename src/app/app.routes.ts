import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./layouts/main-layout/main.routes').then(m => m.MAIN_ROUTES)
  },
  {
    path: 'base',
    loadChildren: () =>
      import('./layouts/empty-layout/empty.routes').then(m => m.EMPTY_ROUTES)
  },
];
