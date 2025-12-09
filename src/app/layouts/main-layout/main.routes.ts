import { Routes } from '@angular/router';
import { MainLayoutComponent } from './main-layout.component';
import { authGuard } from '../../guards/auth.guard';
import { roleGuard } from '../../guards/role.guard';

export const MAIN_ROUTES: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('../../pages/posture-monitor/posture-monitor.component')
            .then(m => m.PostureMonitorComponent),
        canActivate: [authGuard]
      },
      
      {
        path: 'account/:id',
        loadComponent: () =>
          import('../../pages/account/account.component')
            .then(m => m.AccountComponent),
        canActivate: [authGuard]
      },
      
      {
        path: 'roles',
        loadComponent: () =>
          import('../../pages/roles/roles.component')
            .then(m => m.RolesComponent),
        canActivate: [roleGuard],
        data:{
            roles:['Admin']
        }
      },
      
      {
        path: 'users',
        loadComponent: () =>
          import('../../pages/users/users.component')
            .then(m => m.UsersComponent),
        canActivate: [roleGuard],
        data:{
            roles:['Admin']
        }
      },
      
      {
        path: 'change-password',
        loadComponent: () =>
          import('../../pages/change-password/change-password.component')
            .then(m => m.ChangePasswordComponent),
        canActivate: [authGuard]
      },
      
      {
        path: 'posture-monitor-warning-report',
        loadComponent: () =>
          import('../../pages/posture-monitor-warning-report/posture-monitor-warning-report.component')
            .then(m => m.PostureMonitorWarningReportComponent),
        canActivate: [authGuard]
      }
    ]
  }
];
