import { Routes } from '@angular/router';
import { ConnectionDetailsComponent } from './shared/app-components/connection-details/connection-details.component';
import { AdminLayoutComponent } from './shared/components/layouts/admin-layout/admin-layout.component';
import { AuthLayoutComponent } from './shared/components/layouts/auth-layout/auth-layout.component';
import { AuthGuard } from './shared/guards/auth.guard';
import { RedirectGuard } from './shared/guards/redirect.guard';

export const rootRouterConfig: Routes = [
  {
    path: '',
    children: [],
    pathMatch: 'full',
    canActivate:[RedirectGuard]
  },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'sessions',
        loadChildren: () => import('./views/sessions/sessions.module').then(m => m.SessionsModule),
        data: { title: 'Session'}
      }
    ]
  },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
       canActivateChild: [AuthGuard],
        path: 'admin',
        loadChildren: () => import('./views/admin/admin.module').then(m => m.AdminModule),
        data: { title: 'Admin', breadcrumb: 'ניהול'}
      },
      {
        canActivateChild: [AuthGuard],
        path: 'plan',
        loadChildren: () => import('./views/planning/planning.module').then(m => m.PlanningModule)
      },
      {
        canActivateChild: [AuthGuard],
        path: 'supplier',
        loadChildren: () => import('./views/suppliers/supplier.module').then(m => m.SupplierModule)
      },
       {
        canActivateChild: [AuthGuard],
        path: 'financial',
        loadChildren: () => import('./views/financial/financial.module').then(m => m.FinancialModule)
      },
      {
        canActivateChild: [AuthGuard],
        path: 'connection-details',
        component: ConnectionDetailsComponent,
      },
    ]
  },
  {
    path: '**',
    redirectTo: 'sessions/404'
  }
];

